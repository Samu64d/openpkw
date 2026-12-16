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
	private previousHandler: Nullable<ActionExecutor>;
	private currentHandler: Nullable<ActionExecutor>;
	private pendingNext: boolean;

	public constructor(target: LivingEntity, actionCommandQueue: ActionCommandQueue) {
		this.target = target;
		this.actionCommandQueue = actionCommandQueue;
		this.previousHandler = null;
		this.currentHandler = null;
		this.pendingNext = false;
	}

	public getTarget(): LivingEntity {
		return this.target;
	}

	public getActionCommandQueue(): ActionCommandQueue {
		return this.actionCommandQueue;
	}

	public getPreviousHandler(): Nullable<ActionExecutor> {
		return this.previousHandler;
	}

	public getCurrentHandler(): Nullable<ActionExecutor> {
		return this.currentHandler;
	}

	public hasPendingNext(): boolean {
		return this.pendingNext;
	}

	public update(time: TimeProvider): void {
		if (this.pendingNext == true) {
			this.previousHandler = this.currentHandler;
			this.currentHandler = null;
			this.pendingNext = false;
		}

		if (this.currentHandler == null) {
			this.currentHandler = this.dispatchNext();

			if (this.currentHandler == null) {
				return;
			}
		}

		this.currentHandler.update(time);

		if (this.currentHandler.hasFinished() == true) {
			this.pendingNext = true;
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
