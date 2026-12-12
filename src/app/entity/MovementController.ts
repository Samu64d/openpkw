//
// MovementController.ts
//

import Supplier from "../../engine/core/common/Supplier.ts";
import KeyboardDriver from "../../engine/core/interop/KeyboardDriver.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import Action from "./action/Action.ts";
import LivingEntity from "./LivingEntity.ts";

class MovementController {

	private static readonly LONG_PRESS_DELAY_TIME: number = 60;

	private readonly keyboard: KeyboardDriver;
	private readonly target: LivingEntity;
	private readonly configuration: MovementController.Configuration;

	public constructor(keyboard: KeyboardDriver, target: LivingEntity, configuration: MovementController.Configuration) {
		this.keyboard = keyboard;
		this.target = target;
		this.configuration = configuration;
	}

	public update(): void {
		if (this.canBeUpdated() == false) {
			return;
		}

		const northDirectionKey: string = this.configuration.getNorthDirectionKey();
		const eastDirectionKey: string = this.configuration.getEastDirectionKey();
		const southDirectionKey: string = this.configuration.getSouthDirectionKey();
		const westDirectionKey: string = this.configuration.getWestDirectionKey();

		if (this.checkAndTryProcessFor(northDirectionKey, Direction2d.NORTH) == true) {
			return;
		}

		if (this.checkAndTryProcessFor(eastDirectionKey, Direction2d.EAST) == true) {
			return;
		}

		if (this.checkAndTryProcessFor(southDirectionKey, Direction2d.SOUTH) == true) {
			return;
		}

		if (this.checkAndTryProcessFor(westDirectionKey, Direction2d.WEST) == true) {
			return;
		}
	}

	private canBeUpdated(): boolean {
		return this.target.guessNextAction() == Action.NONE;
	}

	private getKeyPressType(key: string): MovementController.PressType {
		if (this.keyboard.isKeyPressed(key) == false) {
			return MovementController.PressType.NONE;
		}

		if (this.keyboard.getKeyPressDeltaTime(key) >= MovementController.LONG_PRESS_DELAY_TIME) {
			return MovementController.PressType.LONG;
		}

		return MovementController.PressType.SHORT;
	}

	private checkAndTryProcessFor(directionKey: string, direction: Direction2d): boolean {
		const sprintKey: string = this.configuration.getSprintKey();
		const moveKeyPressType: MovementController.PressType = this.getKeyPressType(directionKey);
		const sprintKeyPressType: MovementController.PressType = this.getKeyPressType(sprintKey);

		if (moveKeyPressType == MovementController.PressType.SHORT) {
			this.target.face(direction);
			return true;
		}

		if (moveKeyPressType == MovementController.PressType.LONG) {
			if (sprintKeyPressType == MovementController.PressType.NONE) {
				this.target.stepWalk(direction);
			} else {
				this.target.stepRun(direction);
			}

			return true;
		}

		return false;
	}

}

namespace MovementController {

	export const enum PressType {
		NONE,
		SHORT,
		LONG
	}

	@Record()
	export class Configuration {

		public static readonly ARROWS: Supplier<Configuration> = (): Configuration => {
			return new Configuration("ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "ShiftLeft");
		};

		public static readonly WASD: Supplier<Configuration> = (): Configuration => {
			return new Configuration("KeyW", "KeyD", "KeyS", "KeyA", "ShiftLeft");
		};

		private readonly northDirectionKey: string;
		private readonly eastDirectionKey: string;
		private readonly southDirectionKey: string;
		private readonly westDirectionKey: string;
		private readonly sprintKey: string;

		public constructor(northDirectionKey: string, eastDirectionKey: string, southDirectionKey: string, westDirectionKey: string, sprintKey: string) {
			this.northDirectionKey = northDirectionKey;
			this.eastDirectionKey = eastDirectionKey;
			this.southDirectionKey = southDirectionKey;
			this.westDirectionKey = westDirectionKey;
			this.sprintKey = sprintKey;
		}

		public getNorthDirectionKey(): string {
			return this.northDirectionKey;
		}

		public getEastDirectionKey(): string {
			return this.eastDirectionKey;
		}

		public getSouthDirectionKey(): string {
			return this.southDirectionKey;
		}

		public getWestDirectionKey(): string {
			return this.westDirectionKey;
		}

		public getSprintKey(): string {
			return this.sprintKey;
		}

	}

}

export default MovementController;
