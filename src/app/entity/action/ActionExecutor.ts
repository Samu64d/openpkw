//
// ActionExecutor.ts
//

import Vector3d from "../../../engine/core/math/Vector3d.ts";
import Direction2d from "../../../engine/core/math/geometry/Direction2d.ts";
import Direction3d from "../../../engine/core/math/geometry/Direction3d.ts";
import TimeProvider from "../../../engine/core/time/TimeProvider.ts";
import InvalidOperationException from "../../../engine/core/exception/InvalidOperationException.ts";
import LivingEntity from "../LivingEntity.ts";
import Action from "./Action.ts";
import ActionCommand from "./ActionCommand.ts";

export default class ActionExecutor {

	private static computeTargetPosition(command: ActionCommand, originPosition: Vector3d): Vector3d {
		const direction: Direction3d = Direction2d.to3d(command.getDirection());
		const directionVector: Vector3d = Direction3d.toVector(direction).negateZ();
		const offsetVector: Vector3d = directionVector.mul(command.getStepCount());

		return originPosition.clone().addWith(offsetVector);
	}

	private readonly target: LivingEntity;
	private readonly command: ActionCommand;
	private readonly originPosition: Vector3d;
	private readonly targetPosition: Vector3d;
	private startTime: number;
	private endTime: number;

	public constructor(target: LivingEntity, command: ActionCommand) {
		if (command.getAction() == Action.NONE) {
			throw new InvalidOperationException("Cannot provide a command with NONE action");
		}

		this.target = target;
		this.command = command;
		this.originPosition = target.getPosition().clone();
		this.targetPosition = ActionExecutor.computeTargetPosition(command, this.originPosition);
		this.startTime = -1;
		this.endTime = -1;
	}

	public getTarget(): LivingEntity {
		return this.target;
	}

	public getCommand(): ActionCommand {
		return this.command;
	}

	public isStarted(): boolean {
		return this.startTime != -1;
	}

	public update(time: TimeProvider): void {
		if (this.hasFinished() == true) {
			return;
		}

		const currentTime: number = time.now();

		if (this.startTime == -1) {
			this.startTime = currentTime;
		}

		const stepCount: number = this.command.getStepCount();
		const stepTime: number = this.command.getStepTime();

		if (stepCount == 0 || stepTime == 0) {
			this.finish(time);
			return;
		}

		const elapsedTime: number = currentTime - this.startTime;
		const progressFactor: number = elapsedTime / (stepCount * stepTime);
		const entityPosition: Vector3d = this.target.getPosition();

		if (progressFactor >= 1.0) {
			this.finish(time);
			return;
		}

		entityPosition.setWith(this.originPosition).lerpWith(this.targetPosition, progressFactor);
		this.target.setDirection(this.command.getDirection());
	}

	public hasFinished(): boolean {
		return this.endTime != -1;
	}

	private finish(time: TimeProvider): void {
		this.target.getPosition().setWith(this.targetPosition);
		this.target.setDirection(this.command.getDirection());
		this.endTime = time.now();
	}

}
