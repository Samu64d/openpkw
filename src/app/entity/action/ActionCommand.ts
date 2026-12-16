//
// ActionCommand.ts
//

import Nullable from "../../../engine/core/common/Nullable.ts";
import Direction2d from "../../../engine/core/math/geometry/Direction2d.ts";
import AnimationFunction from "../../../engine/core/animation/AnimationFunction.ts";
import Record from "../../../engine/core/reflection/decorators/Record.ts";
import Action from "./Action.ts";

@Record()
export default class ActionCommand {

	private readonly action: Action;
	private readonly direction: Direction2d;
	private readonly stepCount: number;
	private readonly stepTime: number;
	private readonly animationFunction: Nullable<AnimationFunction>;

	public constructor(action: Action, direction: Direction2d, stepCount: number, stepTime: number, animationFunction: Nullable<AnimationFunction> = null) {
		this.action = action;
		this.direction = direction;
		this.stepCount = stepCount;
		this.stepTime = stepTime;
		this.animationFunction = animationFunction;
	}

	public getAction(): Action {
		return this.action;
	}

	public getDirection(): Direction2d {
		return this.direction;
	}

	public getStepCount(): number {
		return this.stepCount;
	}

	public getStepTime(): number {
		return this.stepTime;
	}

	public getAnimationFunction(): Nullable<AnimationFunction> {
		return this.animationFunction;
	}

}
