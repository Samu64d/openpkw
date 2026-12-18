//
// KeyboardMovementController.ts
//

import Supplier from "../../../engine/core/common/Supplier.ts";
import Direction2d from "../../../engine/core/math/geometry/Direction2d.ts";
import KeyboardDriver from "../../../engine/core/interop/KeyboardDriver.ts";
import Record from "../../../engine/core/reflection/decorators/Record.ts";
import Action from "./../action/Action.ts";
import LivingEntity from "../LivingEntity.ts";

class KeyboardMovementController {

	private static readonly LONG_PRESS_DELAY_TIME: number = 60;

	private readonly keyboard: KeyboardDriver;
	private readonly target: LivingEntity;
	private readonly configuration: KeyboardMovementController.Configuration;
	private disabled: boolean;

	public constructor(keyboard: KeyboardDriver, target: LivingEntity, configuration: KeyboardMovementController.Configuration) {
		this.keyboard = keyboard;
		this.target = target;
		this.configuration = configuration;
		this.disabled = false;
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

	public isDisabled(): boolean {
		return this.disabled;
	}

	public disable(): void {
		this.disabled = true;
	}

	public enable(): void {
		this.disabled = false;
	}

	private canBeUpdated(): boolean {
		return this.disabled == false && this.target.guessActionOnNextTick() == Action.NONE;
	}

	private getKeyPressType(key: string): KeyboardMovementController.PressType {
		if (this.keyboard.isKeyPressed(key) == false) {
			return KeyboardMovementController.PressType.NONE;
		}

		if (this.keyboard.getKeyPressDeltaTime(key) >= KeyboardMovementController.LONG_PRESS_DELAY_TIME) {
			return KeyboardMovementController.PressType.LONG;
		}

		return KeyboardMovementController.PressType.SHORT;
	}

	private checkAndTryProcessFor(directionKey: string, direction: Direction2d): boolean {
		const sprintKey: string = this.configuration.getSprintKey();
		const moveKeyPressType: KeyboardMovementController.PressType = this.getKeyPressType(directionKey);
		const sprintKeyPressType: KeyboardMovementController.PressType = this.getKeyPressType(sprintKey);

		if (moveKeyPressType == KeyboardMovementController.PressType.SHORT) {
			if (this.target.getDirection() != direction) {
				this.target.face(direction);
			}

			return true;
		}

		if (moveKeyPressType == KeyboardMovementController.PressType.LONG) {
			if (sprintKeyPressType == KeyboardMovementController.PressType.NONE) {
				this.target.stepWalk(direction);
			} else {
				this.target.stepRun(direction);
			}

			return true;
		}

		return false;
	}

}

namespace KeyboardMovementController {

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

export default KeyboardMovementController;
