//
// LivingEntityHelper.ts
//

import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import Action from "./action/Action.ts";
import LivingEntity from "./LivingEntity.ts";

export default class LivingEntityHelper {

	public static faceRightSide(entity: LivingEntity): void {
		if (entity.guessNextAction() != Action.NONE) {
			return;
		}

		entity.face(Direction2d.rotateClockwise(entity.getDirection()));
	}

	public static circularWalk(entity: LivingEntity, widthStepCount: number, heightStepCount: number): void {
		if (entity.guessNextAction() != Action.NONE) {
			return;
		}

		entity.walk(Direction2d.SOUTH, heightStepCount);
		entity.walk(Direction2d.WEST, widthStepCount);
		entity.walk(Direction2d.NORTH, heightStepCount);
		entity.walk(Direction2d.EAST, widthStepCount);
	}

	private constructor() {
	}

}
