//
// LivingEntityHelper.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import Camera from "../../engine/core/rendering/Camera.ts";
import Action from "./action/Action.ts";
import LivingEntity from "./LivingEntity.ts";

export default class LivingEntityHelper {

	public static faceToRight(entity: LivingEntity): void {
		if (entity.guessActionOnNextTick() != Action.NONE) {
			return;
		}

		entity.face(Direction2d.rotateClockwise(entity.getDirection()));
	}

	public static faceToLeft(entity: LivingEntity): void {
		if (entity.guessActionOnNextTick() != Action.NONE) {
			return;
		}

		entity.face(Direction2d.rotateCounterclockwise(entity.getDirection()));
	}

	public static walkOnCircle(entity: LivingEntity, widthStepCount: number, heightStepCount: number): void {
		if (entity.guessActionOnNextTick() != Action.NONE) {
			return;
		}

		entity.walk(Direction2d.SOUTH, heightStepCount);
		entity.walk(Direction2d.WEST, widthStepCount);
		entity.walk(Direction2d.NORTH, heightStepCount);
		entity.walk(Direction2d.EAST, widthStepCount);
	}

	public static centerCameraOn(entity: LivingEntity, camera: Camera, offset: Vector3d): void {
		const targetPosition: Vector3d = entity.getPosition().mul(0.25);
		const cameraPosition: Vector3d = targetPosition.clone().addWith(offset);

		camera.lookAt(cameraPosition, targetPosition);
	}

	private constructor() {
	}

}
