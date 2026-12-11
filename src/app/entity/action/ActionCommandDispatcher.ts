//
// ActionCommandDispatcher.ts
//

import Nullable from "../../../engine/core/common/Nullable.ts";
import TimeProvider from "../../../engine/core/time/TimeProvider.ts";
import LivingEntity from "../LivingEntity.ts";
import ActionCommand from "./ActionCommand.ts";
import ActionCommandQueue from "./ActionCommandQueue.ts";
import ActionExecutor from "./ActionExecutor.ts";

export default class ActionCommandDispatcher {

	private readonly target: LivingEntity;
	private readonly actionCommandQueue: ActionCommandQueue;
	private currentHandler: Nullable<ActionExecutor>;
	private hasPendingFinish: boolean;

	public constructor(target: LivingEntity, actionCommandQueue: ActionCommandQueue) {
		this.target = target;
		this.actionCommandQueue = actionCommandQueue;
		this.currentHandler = null;
		this.hasPendingFinish = false;
	}

	public getTarget(): LivingEntity {
		return this.target;
	}

	public getActionCommandQueue(): ActionCommandQueue {
		return this.actionCommandQueue;
	}

	public hasCurrentHandler(): boolean {
		return this.currentHandler != null;
	}

	public getCurrentHandler(): Nullable<ActionExecutor> {
		return this.currentHandler;
	}

	public update(time: TimeProvider): void {
		if (this.currentHandler == null || this.hasPendingFinish == true) {
			this.currentHandler = this.dispatchNext();

			if (this.currentHandler == null) {
				return;
			}

			this.hasPendingFinish = false;
		}

		this.currentHandler.update(time);

		if (this.currentHandler.hasFinished() == true) {
			this.hasPendingFinish = true;
		}
	}

	private dispatchNext(): Nullable<ActionExecutor> {
		if (this.actionCommandQueue.isEmpty()) {
			return null;
		}

		const command: ActionCommand = this.actionCommandQueue.pop();
		const handler: ActionExecutor = new ActionExecutor(this.target, command);

		return handler;
	}

}
