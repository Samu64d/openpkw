//
// PlayerEntity.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";
import KeyboardDriver from "../../engine/core/interop/KeyboardDriver.ts";
import SpriteRegistry from "../registry/SpriteRegistry.ts";
import KeyboardMovementController from "./controller/KeyboardMovementController.ts";
import LivingEntity from "./LivingEntity.ts";

export default class PlayerEntity extends LivingEntity {

	private static readonly SPRITE_NAME: string = "player";

	private static readonly CONTROLLER_CONFIGURATION: KeyboardMovementController.Configuration = KeyboardMovementController.Configuration.WASD();

	private readonly controller: KeyboardMovementController;

	public constructor(name: string, spriteList: SpriteRegistry, keyboard: KeyboardDriver, initialPosition: Vector3d = Vector3d.ZERO(), initialDirection: Direction2d = Direction2d.SOUTH) {
		super(name, spriteList, PlayerEntity.SPRITE_NAME, initialPosition, initialDirection);

		this.controller = new KeyboardMovementController(keyboard, this, PlayerEntity.CONTROLLER_CONFIGURATION);
	}

	public override update(time: TimeProvider): void {
		this.controller.update();
		super.update(time);
	}

	public enableKeyboardMovement(): void {
		this.controller.enable();
	}

	public disableKeyboardMovement(): void {
		this.controller.disable();
	}

}
