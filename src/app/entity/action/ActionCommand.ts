//
// ActionCommand.ts
//

import Nullable from "../../../engine/core/common/Nullable.ts";
import Direction2d from "../../../engine/core/math/geometry/Direction2d.ts";
import AnimationTimingFunction from "../../../engine/core/animation/AnimationTimingFunction.ts";
import Record from "../../../engine/core/reflection/decorators/Record.ts";
import Action from "./Action.ts";

@Record()
export default class ActionCommand {

	private readonly action: Action;
	private readonly direction: Direction2d;
	private readonly stepCount: number;
	private readonly stepTime: number;
	private readonly timingFunction: Nullable<AnimationTimingFunction>;

	public constructor(action: Action, direction: Direction2d, stepCount: number, stepTime: number, timingFunction: Nullable<AnimationTimingFunction> = null) {
		this.action = action;
		this.direction = direction;
		this.stepCount = stepCount;
		this.stepTime = stepTime;
		this.timingFunction = timingFunction;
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

	public getTimingFunction(): Nullable<AnimationTimingFunction> {
		return this.timingFunction;
	}

}
