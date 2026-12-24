//
// LevelRenderer.ts
//

import MathHelper from "../../engine/core/math/MathHelper.ts";
import Vector3d from "../../engine/core/math/Vector3d.ts";
import Matrix4d from "../../engine/core/math/Matrix4d.ts";
import Image from "../../engine/core/resource/Image.ts";
import Mesh from "../../engine/core/resource/Mesh.ts";
import Color from "../../engine/core/rendering/Color.ts";
import Colors from "../../engine/core/rendering/Colors.ts";
import Viewport from "../../engine/core/rendering/Viewport.ts";
import PerspectiveProjection from "../../engine/core/rendering/PerspectiveProjection.ts";
import OrthographicProjection from "../../engine/core/rendering/OrthographicProjection.ts";
import Camera from "../../engine/core/rendering/Camera.ts";
import Exception from "../../engine/core/exception/Exception.ts";
import GLVertexBuffer from "../../engine/drivers/graphic/gl/GLVertexBuffer.ts";
import GLElementBuffer from "../../engine/drivers/graphic/gl/GLElementBuffer.ts";
import GLVertexArray from "../../engine/drivers/graphic/gl/GLVertexArray.ts";
import GLTexture from "../../engine/drivers/graphic/gl/GLTexture.ts";
import GLShader from "../../engine/drivers/graphic/gl/GLShader.ts";
import GLVertexShader from "../../engine/drivers/graphic/gl/GLVertexShader.ts";
import GLFragmentShader from "../../engine/drivers/graphic/gl/GLFragmentShader.ts";
import GLProgram from "../../engine/drivers/graphic/gl/GLProgram.ts";
import GLContextManager from "../../engine/drivers/graphic/gl/GLContextManager.ts";
import RenderableResource from "../resource/RenderableResource.ts";
import Tile from "../resource/Tile.ts";
import Prop from "../resource/Prop.ts";
import Sprite from "../resource/Sprite.ts";
import Program from "../resource/Program.ts";
import MapDefinition from "../resource/MapDefinition.ts";
import TileMap from "../resource/TileMap.ts";
import LivingEntity from "../entity/LivingEntity.ts";
import Openpkw from "../../Openpkw.ts";

export default class LevelRenderer {

	private static readonly CLEAR_COLOR: Color.Immutable = Colors.WHITE;

	private static readonly NEAR_DISTANCE: number = 0.1;

	private static readonly FAR_DISTANCE: number = 10000.0;

	private static readonly FOV: number = 0.785;

	private static readonly ORTHOGRAPHIC_ZOOM: number = 1.75;

	private readonly tileMap: TileMap;
	private readonly context: WebGL2RenderingContext;
	private readonly tiles: Map<string, Tile>;
	private readonly props: Map<string, Prop>;
	private readonly sprites: Map<string, Sprite>;
	private readonly programs: Map<string, Program>;
	private readonly modelMap: Map<string, GLVertexArray>;
	private readonly modelTextureListMap: Map<string, GLTexture[]>;
	private readonly modelProgramMap: Map<string, GLProgram>;
	private readonly programMap: Map<string, GLProgram>;
	private readonly contextManager: GLContextManager;
	private readonly viewport: Viewport;
	private readonly perspectiveProjection: PerspectiveProjection;
	private readonly orthographicProjection: OrthographicProjection;
	private readonly camera: Camera;
	private time: number;
	private debugLines: boolean;
	private debugOrthographic: boolean;

	public constructor(openpkw: Openpkw, tileMap: TileMap, context: WebGL2RenderingContext) {
		this.tileMap = tileMap;
		this.context = context;
		this.tiles = openpkw.getTileRegistry().getAll();
		this.props = openpkw.getPropRegistry().getAll();
		this.sprites = openpkw.getSpriteRegistry().getAll();
		this.programs = openpkw.getProgramRegistry().getAll();
		this.programMap = new Map<string, GLProgram>();
		this.modelMap = new Map<string, GLVertexArray>();
		this.modelTextureListMap = new Map<string, GLTexture[]>();
		this.modelProgramMap = new Map<string, GLProgram>();
		this.contextManager = new GLContextManager(context);
		this.viewport = new Viewport(this.context.canvas.width, this.context.canvas.height);
		this.perspectiveProjection = new PerspectiveProjection(this.viewport.getAspectRatio(), LevelRenderer.FOV, LevelRenderer.NEAR_DISTANCE, LevelRenderer.FAR_DISTANCE);
		this.orthographicProjection = new OrthographicProjection(-1.0, 1.0, 1.0, -1.0, LevelRenderer.NEAR_DISTANCE, LevelRenderer.FAR_DISTANCE);
		this.orthographicProjection.setZoomWithAspectRatio(LevelRenderer.ORTHOGRAPHIC_ZOOM, this.viewport.getAspectRatio());
		this.camera = new Camera();
		this.time = 0;
		this.debugLines = false;
		this.debugOrthographic = false;
	}

	public init(): void {
		this.uploadPrograms();
		this.uploadRenderables();
		this.contextManager.enableDepthTest();
		this.contextManager.enableBlend();
		this.contextManager.setAlphaBlend();
		this.camera.lookAt(new Vector3d(3.0, 2.5, 2.5), new Vector3d(3.0, 0.0, 0.0));
	}

	public setViewportSize(width: number, height: number): void {
		this.viewport.setSize(width, height);

		const aspectRatio: number = this.viewport.getAspectRatio();

		this.perspectiveProjection.setAspectRatio(aspectRatio);
		this.orthographicProjection.setZoomWithAspectRatio(LevelRenderer.ORTHOGRAPHIC_ZOOM, aspectRatio);
	}

	public getDebugLines(): boolean {
		return this.debugLines;
	}

	public setDebugLines(debugLines: boolean): void {
		this.debugLines = debugLines;
	}

	public getDebugOrthographic(): boolean {
		return this.debugOrthographic;
	}

	public setDebugOrthographic(debugOrthographic: boolean): void {
		this.debugOrthographic = debugOrthographic;
	}

	public getCamera(): Camera {
		return this.camera;
	}

	public draw(time: number): void {
		this.time = time;
		this.contextManager.setViewport(this.viewport.getWidth(), this.viewport.getHeight());
		this.contextManager.clear(LevelRenderer.CLEAR_COLOR);
		this.updatePrograms();
		this.drawMap();
	}

	private uploadModel(mesh: Mesh): GLVertexArray {
		const vao: GLVertexArray = new GLVertexArray(this.contextManager);
		const vbo: GLVertexBuffer = new GLVertexBuffer(this.contextManager);
		const ebo: GLElementBuffer = new GLElementBuffer(this.contextManager);

		vao.bind();
		vbo.bind();
		vbo.loadData(mesh.getVertexList());
		this.context.vertexAttribPointer(0, 3, this.context.FLOAT, false, 5 * 4, 0);
		this.context.enableVertexAttribArray(0);
		this.context.vertexAttribPointer(1, 2, this.context.FLOAT, false, 5 * 4, 3 * 4);
		this.context.enableVertexAttribArray(1);
		ebo.bind();
		ebo.loadData(mesh.getIndexList());
		vao.ebo = mesh.getIndexList().length;
		vao.unbind();
		vbo.unbind();
		ebo.unbind();

		return vao;
	}

	private uploadTexture(image: Image): GLTexture {
		const texture: GLTexture = new GLTexture(this.contextManager, this.context.TEXTURE_2D);

		texture.bind();
		this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_S, this.context.CLAMP_TO_EDGE);
		this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_WRAP_T, this.context.CLAMP_TO_EDGE);
		this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MIN_FILTER, this.context.NEAREST);
		this.context.texParameteri(this.context.TEXTURE_2D, this.context.TEXTURE_MAG_FILTER, this.context.NEAREST);
		texture.loadImageData(image.getWidth(), image.getHeight(), image.getData().unsafeGetSourceView());
		texture.unbind();

		return texture;
	}

	private uploadRenderables(): void {
		const renderableList: RenderableResource[] = [
			...Array.from(this.tiles.values()),
			...Array.from(this.props.values()),
			...Array.from(this.sprites.values())
		];

		for (const renderable of renderableList) {
			const name: string = renderable.getName();
			const model: Mesh = renderable.getModel();
			const textureList: Image[] = renderable.getTextureList();
			const programName: string = renderable.getProgramName();
			const uploadedModel: GLVertexArray = this.uploadModel(model);
			const uploadedTextureList: GLTexture[] = new Array<GLTexture>(textureList.length);
			const uploadedProgram: GLProgram = this.programMap.get(programName) as GLProgram;

			for (let i: number = 0; i < textureList.length; i++) {
				uploadedTextureList[i] = this.uploadTexture(textureList[i]);
			}

			this.modelMap.set(name, uploadedModel);
			this.modelTextureListMap.set(name, uploadedTextureList);
			this.modelProgramMap.set(name, uploadedProgram);
		}
	}

	private uploadShader(source: string, type: number): GLShader {
		const shader: GLFragmentShader = type ? new GLFragmentShader(this.contextManager, source) : new GLVertexShader(this.contextManager, source);

		shader.compile();

		if (shader.getCompilationStatus() == GLShader.CompilationStatus.FAILED) {
			throw new Exception(shader.getCompilationError() ?? "Failed to compile shader: unknown error");
		}

		return shader;
	}

	private uploadProgram(vertexShaderSource: string, fragmentShaderSource: string): GLProgram {
		const program: GLProgram = new GLProgram(this.contextManager);
		const uploadedVertexShader: GLShader = this.uploadShader(vertexShaderSource, 0);
		const uploadedFragmentShader: GLShader = this.uploadShader(fragmentShaderSource, 1);

		program.attachShader(uploadedVertexShader);
		program.attachShader(uploadedFragmentShader);
		program.link();

		if (program.getLinkingStatus() == GLProgram.LinkingStatus.FAILED) {
			throw new Exception(program.getLinkingError() ?? "Failed to link program: unknown error");
		}

		uploadedVertexShader.dispose();
		uploadedFragmentShader.dispose();
		return program;
	}

	private uploadPrograms(): void {
		for (const program of this.programs.values()) {
			const name: string = program.getName();
			const vertexShaderSource: string = program.getVertexShaderSource();
			const fragmentShaderSource: string = program.getFragmentShaderSource();
			const uploadedProgram: GLProgram = this.uploadProgram(vertexShaderSource, fragmentShaderSource);

			this.programMap.set(name, uploadedProgram);
		}
	}

	private updatePrograms(): void {
		for (const program of this.programMap.values()) {
			const viewportSizeLocation = this.context.getUniformLocation(program.getProgramObject(), "viewportSize");
			const projectionLocation = this.context.getUniformLocation(program.getProgramObject(), "projection");
			const timeLocation = this.context.getUniformLocation(program.getProgramObject(), "time");
			const viewportSize: number[] = this.viewport.getSize();
			const projectionMatrix: Matrix4d = this.debugOrthographic == true ? this.orthographicProjection.getMatrix() : this.perspectiveProjection.getMatrix();

			program.use();
			this.context.uniform2iv(viewportSizeLocation, viewportSize);
			this.context.uniformMatrix4fv(projectionLocation, false, projectionMatrix.getArray());
			this.context.uniform1f(timeLocation, this.time / 100.0);
			program.unuse();
		}
	}

	private drawModel(modelName: string, modelMatrix: Matrix4d, textureIndex: number = 0): void {
		const program: GLProgram = this.modelProgramMap.get(modelName) as GLProgram;
		const modelViewLocation = this.context.getUniformLocation(program.getProgramObject(), "modelView");
		const vao: GLVertexArray = this.modelMap.get(modelName) as GLVertexArray;
		const texture: GLTexture = (this.modelTextureListMap.get(modelName) as GLTexture[])[textureIndex];

		if (texture == null) {
			throw new Exception("Cannot retrive texture frame with index " + textureIndex.toString());
		}

		const elementType: GLenum = this.debugLines == true ? this.context.LINE_STRIP : this.context.TRIANGLES;
		const modelViewMatrix: Matrix4d = this.camera.getMatrix().clone().mul(modelMatrix);

		program.use();
		this.context.uniformMatrix4fv(modelViewLocation, false, modelViewMatrix.getArray());
		vao.bind();
		texture.bind();
		this.context.drawElements(elementType, vao.ebo, this.context.UNSIGNED_INT, 0);
		vao.unbind();
		program.unuse();
		modelViewMatrix.dispose();
	}

	private drawTile(tileName: string, tileXPos: number, tileYPos: number, tileZPos: number, rotation: number = 0): void {
		const step: number = 0.25;
		const modelXPos: number = tileXPos * step;
		const modelYPos: number = tileYPos * step;
		const modelZPos: number = tileZPos * step;
		const modelMatrix: Matrix4d = Matrix4d.TRANSLATE(modelXPos, modelYPos, modelZPos);
		const textureIndex: number = tileName == "grass" ? (MathHelper.mod(tileZPos, 4) * 4) + MathHelper.mod(tileXPos, 4) : 0;

		if (rotation != 0) {
			const rotationMatrix: Matrix4d = Matrix4d.ROTATE(rotation / 180 * Math.PI, 0, 0);

			modelMatrix.mul(rotationMatrix);
			rotationMatrix.dispose();
		}

		try {
			this.drawModel(tileName, modelMatrix, textureIndex);
		} finally {
			modelMatrix.dispose();
		}
	}

	private drawProp(propName: string, xPos: number, yPos: number, zPos: number, xRotation: number = 0): void {
		const step: number = 0.25;
		const modelXPos: number = (xPos - 0.5) * step;
		const modelYPos: number = yPos * step;
		const modelZPos: number = (zPos - 0.5) * step;
		const modelMatrix: Matrix4d = Matrix4d.TRANSLATE(modelXPos, modelYPos, modelZPos);

		if (xRotation != 0) {
			const rotationMatrix: Matrix4d = Matrix4d.ROTATE(xRotation / 180 * Math.PI, 0, 0);

			modelMatrix.mul(rotationMatrix);
			rotationMatrix.dispose();
		}

		try {
			this.drawModel(propName, modelMatrix);
		} finally {
			modelMatrix.dispose();
		}
	}

	private drawSprite(spriteName: string, xPos: number, yPos: number, zPos: number, frameIndex: number = 0): void {
		const step: number = 0.25;
		const modelXPos: number = (xPos - 0.6) * step;
		const modelYPos: number = yPos * step + 0.12;
		const modelZPos: number = (zPos + 0.4) * step;
		const modelMatrix: Matrix4d = Matrix4d.TRANSLATE(modelXPos, modelYPos, modelZPos);

		try {
			this.drawModel(spriteName, modelMatrix, frameIndex);
		} finally {
			modelMatrix.dispose();
		}
	}

	private drawMap(): void {
		const map: MapDefinition = this.tileMap.getMap();
		const palette: MapDefinition.Palette = map.palette;
		const terrain: MapDefinition.Terrain = map.terrain;

		for (let y: number = 0; y < terrain.length; y++) {
			const layer: string[][] = terrain[y];

			for (let z: number = 0; z < layer.length; z++) {
				const row: string[] = layer[z];

				for (let x: number = 0; x < row.length; x++) {
					const paletteIndex: string = row[x];
					const tileConfig: string = palette[paletteIndex];
					const elementConfigList: string[] = tileConfig.split(";");

					for (const elementConfig of elementConfigList) {
						const modelName: string = elementConfig.split(":").at(0) ?? "air";

						if (modelName == "air") {
							continue;
						}

						const rotation: number = Number(elementConfig.split(":").at(1) ?? 0);

						this.drawTile(modelName, x, y, z, rotation);
					}
				}
			}
		}

		const propList: MapDefinition.Prop[] = map.props;

		for (const prop of propList) {
			const propName: string = prop.name;
			const xPos: number = prop.pos[0];
			const yPos: number = prop.pos[1];
			const zPos: number = prop.pos[2];
			const xRotation: number = prop.rot ?? 0;

			this.drawProp(propName, xPos, yPos, zPos, xRotation);
		}

		const entityList: LivingEntity[] = Openpkw.getInstance().getLivingEntityList();

		for (const entity of entityList) {
			const spriteName: string = entity.getSprite().getName();
			const position: Vector3d = entity.getPosition();
			const xPos: number = position.getX();
			const yPos: number = position.getY();
			const zPos: number = position.getZ();
			const frameIndex: number = entity.getSpriteTextureIndex();

			this.drawTile("shadow", xPos, yPos, zPos);
			this.drawSprite(spriteName, xPos, yPos, zPos, frameIndex);
		}
	}

}
