//
// MovementController.ts
//

import Supplier from "../../engine/core/common/Supplier.ts";
import KeyboardDriver from "../../engine/core/interop/KeyboardDriver.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import Action from "./action/Action.ts";
import LivingEntity from "./LivingEntity.ts";

class MovementController {

	private static readonly LONG_PRESS_DELAY_TIME: number = 75;

	private readonly keyboard: KeyboardDriver;
	private readonly target: LivingEntity;
	private readonly configuration: MovementController.Configuration;

	public constructor(keyboard: KeyboardDriver, target: LivingEntity, configuration: MovementController.Configuration) {
		this.keyboard = keyboard;
		this.target = target;
		this.configuration = configuration;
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

	public update(): void {
		if (this.target.getCurrentAction() != Action.NONE) {
			return;
		}

		const moveNorthKey: string = this.configuration.getMoveNorthKey();
		const moveEastKey: string = this.configuration.getMoveEastKey();
		const moveSouthKey: string = this.configuration.getMoveSouthKey();
		const moveWestKey: string = this.configuration.getMoveWestKey();
		const sprintKey: string = this.configuration.getSprintKey();
		const moveNorthKeyPressType: MovementController.PressType = this.getKeyPressType(moveNorthKey);
		const moveEastKeyPressType: MovementController.PressType = this.getKeyPressType(moveEastKey);
		const moveSouthKeyPressType: MovementController.PressType = this.getKeyPressType(moveSouthKey);
		const moveWestKeyPressType: MovementController.PressType = this.getKeyPressType(moveWestKey);
		const sprintKeyPressType: MovementController.PressType = this.getKeyPressType(sprintKey);

		if (moveNorthKeyPressType == MovementController.PressType.SHORT) {
			this.target.faceNorth();
		} else if (moveNorthKeyPressType == MovementController.PressType.LONG) {
			if (sprintKeyPressType == MovementController.PressType.NONE) {
				this.target.stepWalkNorth();
			} else {
				this.target.stepRunNorth();
			}
		} else if (moveEastKeyPressType == MovementController.PressType.SHORT) {
			this.target.faceEast();
		} else if (moveEastKeyPressType == MovementController.PressType.LONG) {
			if (sprintKeyPressType == MovementController.PressType.NONE) {
				this.target.stepWalkEast();
			} else {
				this.target.stepRunEast();
			}
		} else if (moveSouthKeyPressType == MovementController.PressType.SHORT) {
			this.target.faceSouth();
		} else if (moveSouthKeyPressType == MovementController.PressType.LONG) {
			if (sprintKeyPressType == MovementController.PressType.NONE) {
				this.target.stepWalkSouth();
			} else {
				this.target.stepRunSouth();
			}
		} else if (moveWestKeyPressType == MovementController.PressType.SHORT) {
			this.target.faceWest();
		} else if (moveWestKeyPressType == MovementController.PressType.LONG) {
			if (sprintKeyPressType == MovementController.PressType.NONE) {
				this.target.stepWalkWest();
			} else {
				this.target.stepRunWest();
			}
		}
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

		private readonly moveNorthKey: string;
		private readonly moveEastKey: string;
		private readonly moveSouthKey: string;
		private readonly moveWestKey: string;
		private readonly sprintKey: string;

		public constructor(moveNorthKey: string, moveEastKey: string, moveSouthKey: string, moveWestKey: string, sprintKey: string) {
			this.moveNorthKey = moveNorthKey;
			this.moveEastKey = moveEastKey;
			this.moveSouthKey = moveSouthKey;
			this.moveWestKey = moveWestKey;
			this.sprintKey = sprintKey;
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

		public getSprintKey(): string {
			return this.sprintKey;
		}

	}

}

export default MovementController;
