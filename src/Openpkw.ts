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
import MovementController from "./app/entity/MovementController.ts";
import LivingEntity from "./app/entity/LivingEntity.ts";
import LevelRenderer from "./app/renderer/LevelRenderer.ts";

export default class Openpkw extends BrowserCanvasApplication {

	public static getInstance(): Openpkw {
		if (Openpkw.instance == null) {
			throw new Exception("Trying to access an uninitialized class instance");
		}

		return Openpkw.instance;
	}

	private static instance: Nullable<Openpkw> = null;

	private static readonly LOG_ID: string = "MAIN";

	private static readonly LOG_FILE_NAME: string = "./openpkw.log";

	private static readonly PLAYER_CAMERA_OFFSET: Vector3d = new Vector3d(0.0, 2.5, 2.5);

	private readonly logger: Logger;
	private readonly keyboard: KeyboardDriver;
	private renderer: Nullable<LevelRenderer>;
	private frameTime: number;
	private lastUpdateTime: number;
	private lastKeyPressTime: number;
	private fpsCounter: BrowserFPSCounter;

	private readonly tileRegistry: TileRegistry;
	private readonly propRegistry: PropRegistry;
	private readonly spriteRegistry: SpriteRegistry;
	private readonly programRegistry: ProgramRegistry;
	private readonly tileMapRegistry: TileMapRegistry;
	private readonly livingEntityList: LivingEntity[];
	private player: Nullable<LivingEntity>;
	private playerController: Nullable<MovementController>;

	private constructor() {
		super(BrowserCanvasApplication.ADAPTIVE_RESOLUTION(0.65), false);

		this.logger = new Logger(Openpkw.LOG_ID, Openpkw.LOG_FILE_NAME);
		this.keyboard = DriverRegistry.get(KeyboardDriver);
		this.renderer = null;
		this.frameTime = 0;
		this.lastUpdateTime = -1;
		this.lastKeyPressTime = -1;
		this.fpsCounter = new BrowserFPSCounter(this, BrowserFPSCounter.MeasurementMode.AVERAGE);

		this.tileRegistry = new TileRegistry();
		this.propRegistry = new PropRegistry();
		this.spriteRegistry = new SpriteRegistry();
		this.programRegistry = new ProgramRegistry();
		this.tileMapRegistry = new TileMapRegistry();
		this.livingEntityList = new Array<LivingEntity>();
		this.player = null;
		this.playerController = null;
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

		this.createLivingEntity("npc_0", new Vector3d(8, 0, 29));
		this.createLivingEntity("npc_1", new Vector3d(11, 0, 28));
		this.player = this.createLivingEntity("player", new Vector3d(8, 0, 27));
		this.playerController = new MovementController(this.keyboard, this.player, MovementController.Configuration.ARROWS());
	}

	public override onClientResize(width: number, height: number): void {
	}

	public override onCanvasResize(width: number, height: number): void {
		if (this.renderer == null) {
			return;
		}

		this.renderer.setViewportSize(width, height);
		this.renderer.draw(this.frameTime);
	}

	public override onRenderingContextLost(): void {
	}

	public override onRenderingContextRestored(): void {
	}

	public override onError(e: unknown): void {
		if ((e instanceof Error) == false) {
			return;
		}

		const message: string = e.name + ": " + e.message + " \n Stack trace ->\n" + e.stack;

		this.logger.critical(message);
	}

	public override dispose(): void {
		super.dispose();

		this.logger.dispose();
	}

	public getLogger(): Logger {
		return this.logger;
	}

	public getRenderer(): Nullable<LevelRenderer> {
		return this.renderer;
	}

	public getFrameTime(): number {
		return this.frameTime;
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
		return this.livingEntityList;
	}

	private update(): void {
		if (this.renderer == null) {
			return;
		}

		const now: number = this.getTimeProvider().now();
		const elapsed: number = now - this.lastUpdateTime;

		if (elapsed > 10) {
			this.lastUpdateTime = now - (elapsed % 10);

			if (this.keyboard.isKeyPressed("KeyP")) {
				if (now - this.lastKeyPressTime >= 200) {
					this.lastKeyPressTime = now;
					this.renderer.setDebugLines(!this.renderer.getDebugLines());
				}
			}

			this.frameTime += Math.floor(elapsed / 10);
		}

		if (this.player != null && this.playerController != null) {
			const targetPosition: Vector3d = this.player.getPosition().clone().mul(0.25);
			const cameraPosition: Vector3d = targetPosition.clone().addWith(Openpkw.PLAYER_CAMERA_OFFSET);

			this.playerController.update();
			this.player.update(this.getTimeProvider());
			this.renderer.getCamera().lookAt(cameraPosition, targetPosition);
		}

		for (const entity of this.livingEntityList) {
			if (entity === this.player) {
				continue;
			}

			entity.update(this.getTimeProvider());

			if (Random.int(0, 1024) == 0) {
				entity.face(Direction2d.rotateClockwise(entity.getDirection()));
			}
		}

		this.renderer.draw(this.frameTime);
		this.browserWindow.requestAnimationFrame(this.update.bind(this));
		this.fpsCounter.update();
	}

	private initLoop(): void {
		const renderingContext: Nullable<WebGL2RenderingContext> = this.getRenderingContext();

		if (renderingContext == null) {
			throw new Error("Cannot access rendering context");
		}

		this.renderer = new LevelRenderer(this, this.tileMapRegistry.get("tile_map_0"), renderingContext);
		this.renderer.init();
		this.lastUpdateTime = this.getTimeProvider().now();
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

	private createLivingEntity(spriteBaseName: string, initialPosition: Vector3d): LivingEntity {
		const entity: LivingEntity = new LivingEntity(this.spriteRegistry, spriteBaseName);

		entity.getPosition().setWith(initialPosition);
		this.livingEntityList.push(entity);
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
