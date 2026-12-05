//
// MovementController.ts
//

import Supplier from "../../engine/core/common/Supplier.ts";
import KeyboardDriver from "../../engine/core/interop/KeyboardDriver.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import LivingEntity from "./LivingEntity.ts";

class MovementController {

	private static readonly ACTION_START_DELAY: number = 50;

	private readonly keyboard: KeyboardDriver;
	private readonly target: LivingEntity;
	private readonly configuration: MovementController.Configuration;

	public constructor(keyboard: KeyboardDriver, target: LivingEntity, configuration: MovementController.Configuration) {
		this.keyboard = keyboard;
		this.target = target;
		this.configuration = configuration;
	}

	public update(): void {
		const moveNorthKey: string = this.configuration.getMoveNorthKey();
		const moveEastKey: string = this.configuration.getMoveEastKey();
		const moveSouthKey: string = this.configuration.getMoveSouthKey();
		const moveWestKey: string = this.configuration.getMoveWestKey();

		if (this.keyboard.isKeyPressed(moveNorthKey) == true) {
			if (this.keyboard.getKeyPressDeltaTime(moveNorthKey) >= MovementController.ACTION_START_DELAY) {
				this.target.stepNorth();
			} else {
				this.target.faceNorth();
			}
		} else if (this.keyboard.isKeyPressed(moveEastKey) == true) {
			if (this.keyboard.getKeyPressDeltaTime(moveEastKey) >= MovementController.ACTION_START_DELAY) {
				this.target.stepEast();
			} else {
				this.target.faceEast();
			}
		} else if (this.keyboard.isKeyPressed(this.configuration.getMoveSouthKey()) == true) {
			if (this.keyboard.getKeyPressDeltaTime(moveSouthKey) >= MovementController.ACTION_START_DELAY) {
				this.target.stepSouth();
			} else {
				this.target.stepSouth();
			}
		} else if (this.keyboard.isKeyPressed(this.configuration.getMoveWestKey()) == true) {
			if (this.keyboard.getKeyPressDeltaTime(moveWestKey) >= MovementController.ACTION_START_DELAY) {
				this.target.stepWest();
			} else {
				this.target.stepWest();
			}
		}
	}

}

namespace MovementController {

	@Record()
	export class Configuration {

		public static readonly ARROWS: Supplier<Configuration> = (): Configuration => {
			return new Configuration("ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft");
		};

		public static readonly WASD: Supplier<Configuration> = (): Configuration => {
			return new Configuration("KeyW", "KeyD", "KeyS", "KeyA");
		};

		private readonly moveNorthKey: string;
		private readonly moveEastKey: string;
		private readonly moveSouthKey: string;
		private readonly moveWestKey: string;

		public constructor(moveNorthKey: string, moveEastKey: string, moveSouthKey: string, moveWestKey: string) {
			this.moveNorthKey = moveNorthKey;
			this.moveEastKey = moveEastKey;
			this.moveSouthKey = moveSouthKey;
			this.moveWestKey = moveWestKey;
		}

		public getMoveNorthKey(): string {
			return this.moveNorthKey;
		}

		public getMoveEastKey(): string {
			return this.moveEastKey;
		}

		public getMoveSouthKey(): string {
			return this.moveSouthKey;
		}

		public getMoveWestKey(): string {
			return this.moveWestKey;
		}

	}

}

export default MovementController;
