//
// Openpkw.ts
//

import Nullable from "./engine/core/common/Nullable.ts";
import Random from "./engine/core/math/Random.ts";
import Vector3d from "./engine/core/math/Vector3d.ts";
import Direction2d from "./engine/core/math/geometry/Direction2d.ts";
import MemoryDriver from "./engine/core/interop/MemoryDriver.ts";
import FileSystemDriver from "./engine/core/interop/FileSystemDriver.ts";
import KeyboardDriver from "./engine/core/interop/KeyboardDriver.ts";
import DriverRegistry from "./engine/core/interop/DriverRegistry.ts";
import Logger from "./engine/core/util/logger/Logger.ts";
import Exception from "./engine/core/exception/Exception.ts";
import BrowserMemoryDriver from "./engine/drivers/memory/browser/BrowserMemoryDriver.ts";
import NodeFileSystemDriver from "./engine/drivers/filesystem/node/NodeFileSystemDriver.ts";
import BrowserKeyboardDriver from "./engine/drivers/keyboard/browser/BrowserKeyboardDriver.ts";
import NodeProcess from "./engine/platform/node/NodeProcess.ts";
import BrowserFPSCounter from "./engine/application/BrowserFPSCounter.ts";
import BrowserCanvasApplication from "./engine/application/BrowserCanvasApplication.ts";
import TileRegistry from "./app/registry/TileRegistry.ts";
import PropRegistry from "./app/registry/PropRegistry.ts";
import SpriteRegistry from "./app/registry/SpriteRegistry.ts";
import ProgramRegistry from "./app/registry/ProgramRegistry.ts";
import TileMapRegistry from "./app/registry/TileMapRegistry.ts";
import LivingEntity from "./app/entity/LivingEntity.ts";
import LivingEntityHelper from "./app/entity/LivingEntityHelper.ts";
import PlayerEntity from "./app/entity/PlayerEntity.ts";
import LevelRenderer from "./app/renderer/LevelRenderer.ts";

export default class Openpkw extends BrowserCanvasApplication {

	public static getInstance(): Openpkw {
		if (Openpkw.instance == null) {
			throw new Exception("Trying to access an uninitialized class instance");
		}

		return Openpkw.instance;
	}

	private static instance: Nullable<Openpkw> = null;

	private static readonly RESOLUTION_SCALE_FACTOR: number = 0.65;

	private static readonly ANTIALISING: boolean = false;

	private static readonly LOG_ID: string = "MAIN";

	private static readonly LOG_FILE_NAME: string = "./openpkw.log";

	private static readonly TICK_DURATION: number = 10;

	private static readonly PLAYER_PERSPECTIVE_CAMERA_OFFSET: Vector3d = new Vector3d(0.0, 2.75, 2.5);

	private static readonly PLAYER_ORTHOGRAPHIC_CAMERA_OFFSET: Vector3d = new Vector3d(-2.5, 2.75, 2.5);

	private readonly keyboard: KeyboardDriver;
	private readonly fpsCounter: BrowserFPSCounter;
	private readonly logger: Logger;
	private readonly tileRegistry: TileRegistry;
	private readonly propRegistry: PropRegistry;
	private readonly spriteRegistry: SpriteRegistry;
	private readonly programRegistry: ProgramRegistry;
	private readonly tileMapRegistry: TileMapRegistry;
	private readonly entityList: LivingEntity[];
	private tickTime: number;
	private lastTickUpdateTime: number;
	private lastKeyPressTime: number;
	private renderer: Nullable<LevelRenderer>;

	private constructor() {
		super(BrowserCanvasApplication.ADAPTIVE_RESOLUTION(Openpkw.RESOLUTION_SCALE_FACTOR), Openpkw.ANTIALISING);

		this.keyboard = DriverRegistry.get(KeyboardDriver);
		this.fpsCounter = new BrowserFPSCounter(this, BrowserFPSCounter.MeasurementMode.AVERAGE);
		this.logger = new Logger(Openpkw.LOG_ID, Openpkw.LOG_FILE_NAME);
		this.tileRegistry = new TileRegistry();
		this.propRegistry = new PropRegistry();
		this.spriteRegistry = new SpriteRegistry();
		this.programRegistry = new ProgramRegistry();
		this.tileMapRegistry = new TileMapRegistry();
		this.entityList = new Array<LivingEntity>();
		this.tickTime = 0;
		this.lastTickUpdateTime = -1;
		this.lastKeyPressTime = -1;
		this.renderer = null;
	}

	public override onReady(): void {
		this.logger.info("Start initializing application");

		TileRegistry.registerAll(this.tileRegistry);
		PropRegistry.registerAll(this.propRegistry);
		SpriteRegistry.registerAll(this.spriteRegistry);
		ProgramRegistry.registerAll(this.programRegistry);
		TileMapRegistry.registerAll(this.tileMapRegistry);

		this.initLoop();
		this.initAudio();
		this.fpsCounter.appendToBody();

		this.createPlayerEntity(new Vector3d(8, 0, 27));
		this.createLivingEntity("npc_0", "npc_0", new Vector3d(8, 0, 31));
		this.createLivingEntity("npc_1", "npc_1", new Vector3d(10, 0, 28));
	}

	public override onClientResize(width: number, height: number): void {
	}

	public override onCanvasResize(width: number, height: number): void {
		if (this.renderer == null) {
			return;
		}

		this.renderer.setViewportSize(width, height);
		this.renderer.draw(this.tickTime);
	}

	public override onRenderingContextLost(): void {
	}

	public override onRenderingContextRestored(): void {
	}

	public override onError(e: unknown): void {
		if ((e instanceof Error) == false) {
			return;
		}

		const message: string = "Unhandled " + e.name + ": " + e.message + " \n Stack trace ->\n" + e.stack;

		this.logger.critical(message);
	}

	public override dispose(): void {
		super.dispose();

		this.logger.dispose();
	}

	public getLogger(): Logger {
		return this.logger;
	}

	public getTileRegistry(): TileRegistry {
		return this.tileRegistry;
	}

	public getSpriteRegistry(): SpriteRegistry {
		return this.spriteRegistry;
	}

	public getPropRegistry(): PropRegistry {
		return this.propRegistry;
	}

	public getProgramRegistry(): ProgramRegistry {
		return this.programRegistry;
	}

	public getTileMapRegistry(): TileMapRegistry {
		return this.tileMapRegistry;
	}

	public getLivingEntityList(): LivingEntity[] {
		return this.entityList;
	}

	public getTickTime(): number {
		return this.tickTime;
	}

	public getRenderer(): Nullable<LevelRenderer> {
		return this.renderer;
	}

	private getCurrentTime(): number {
		return this.getTimeProvider().now();
	}

	private update(): void {
		if (this.renderer == null) {
			return;
		}

		const currentTime: number = this.getCurrentTime();
		const elapsedTime: number = currentTime - this.lastTickUpdateTime;

		if (elapsedTime >= Openpkw.TICK_DURATION) {
			this.lastTickUpdateTime = currentTime - (elapsedTime % Openpkw.TICK_DURATION);

			if (currentTime - this.lastKeyPressTime >= 100) {
				if (this.keyboard.isKeyPressed("KeyP")) {
					this.renderer.setDebugLines(!this.renderer.getDebugLines());
					this.lastKeyPressTime = currentTime;
				}

				if (this.keyboard.isKeyPressed("KeyO")) {
					this.renderer.setDebugOrthographic(!this.renderer.getDebugOrthographic());
					this.lastKeyPressTime = currentTime;
				}

			}

			for (const entity of this.entityList) {
				const entityName: string = entity.getName();

				if (entityName == "player") {
					const cameraOffset: Vector3d = this.renderer.getDebugOrthographic() == true ? Openpkw.PLAYER_ORTHOGRAPHIC_CAMERA_OFFSET : Openpkw.PLAYER_PERSPECTIVE_CAMERA_OFFSET;

					LivingEntityHelper.centerCameraOn(entity, this.renderer.getCamera(), cameraOffset);
				} else if (entityName == "npc_0") {
					LivingEntityHelper.walkOnCircle(entity, 1, 2);
				} else if (entityName == "npc_1" && Random.int(0, 1024) == 0) {
					LivingEntityHelper.faceToRight(entity);
				}

				entity.update(this.getTimeProvider());
			}

			this.tickTime += Math.floor(elapsedTime / Openpkw.TICK_DURATION);
		}

		this.renderer.draw(this.tickTime);
		this.fpsCounter.update();
		this.browserWindow.requestAnimationFrame(this.update.bind(this));
	}

	private initLoop(): void {
		const renderingContext: Nullable<WebGL2RenderingContext> = this.getRenderingContext();

		if (renderingContext == null) {
			throw new Error("Cannot access rendering context");
		}

		this.renderer = new LevelRenderer(this, this.tileMapRegistry.get("tile_map_0"), renderingContext);
		this.renderer.init();
		this.lastTickUpdateTime = this.getCurrentTime();
		this.browserWindow.requestAnimationFrame(this.update.bind(this));

		this.logger.info("Requesting update frame completed");
	}

	/**
	 * @todo Eyecandy
	 */
	private initAudio(): void {
		const audio: HTMLAudioElement = document.createElement("audio");

		document.body.appendChild(audio);
		audio.src = "./resources/music/track/track_1.mp3";
		audio.loop = true;
		audio.style.display = "none";
		void audio.play();
	}

	private createPlayerEntity(initialPosition: Vector3d): LivingEntity {
		const player: PlayerEntity = new PlayerEntity("player", this.spriteRegistry, this.keyboard, initialPosition);

		this.entityList.push(player);
		return player;
	}

	private createLivingEntity(name: string, spriteBaseName: string, initialPosition: Vector3d): LivingEntity {
		const entity: LivingEntity = new LivingEntity(name, this.spriteRegistry, spriteBaseName, initialPosition, Direction2d.SOUTH);

		this.entityList.push(entity);
		return entity;
	}

	static {
		if (NodeProcess.getType() == NodeProcess.Type.RENDERER) {
			DriverRegistry.register(MemoryDriver, new BrowserMemoryDriver());
			DriverRegistry.register(FileSystemDriver, new NodeFileSystemDriver());
			DriverRegistry.register(KeyboardDriver, new BrowserKeyboardDriver());

			Openpkw.instance = new Openpkw();
		}
	}

}
