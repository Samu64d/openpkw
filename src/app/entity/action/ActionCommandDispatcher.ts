//
// ActionCommandDispatcher.ts
//

import Nullable from "../../../engine/core/common/Nullable.ts";
import TimeProvider from "../../../engine/core/time/TimeProvider.ts";
import LivingEntity from "../LivingEntity.ts";
import ActionCommand from "./ActionCommand.ts";
import ActionCommandQueue from "./ActionCommandQueue.ts";
import ActionCommandExecutor from "./ActionCommandExecutor.ts";

export default class ActionCommandDispatcher {

	private readonly target: LivingEntity;
	private readonly commandQueue: ActionCommandQueue;
	private previousHandler: Nullable<ActionCommandExecutor>;
	private currentHandler: Nullable<ActionCommandExecutor>;
	private pendingNext: boolean;

	public constructor(target: LivingEntity, commandQueue: ActionCommandQueue) {
		this.target = target;
		this.commandQueue = commandQueue;
		this.previousHandler = null;
		this.currentHandler = null;
		this.pendingNext = false;
	}

	public getTarget(): LivingEntity {
		return this.target;
	}

	public getCommandQueue(): ActionCommandQueue {
		return this.commandQueue;
	}

	public getPreviousCommand(): Nullable<ActionCommand> {
		if (this.previousHandler == null) {
			return null;
		}

		return this.previousHandler.getCommand();
	}

	public getCurrentCommand(): Nullable<ActionCommand> {
		if (this.currentHandler == null) {
			return null;
		}

		return this.currentHandler.getCommand();
	}

	public hasPendingNext(): boolean {
		return this.pendingNext;
	}

	public update(time: TimeProvider): void {
		if (this.currentHandler == null || this.pendingNext == true) {
			this.previousHandler = this.currentHandler;
			this.currentHandler = this.dispatchNext();
			this.pendingNext = false;
			return;
		}

		this.currentHandler.update(time);

		if (this.currentHandler.hasFinished() == true) {
			this.pendingNext = true;
		}
	}

	private dispatchNext(): Nullable<ActionCommandExecutor> {
		if (this.commandQueue.isEmpty()) {
			return null;
		}

		const command: ActionCommand = this.commandQueue.pop();
		const handler: ActionCommandExecutor = new ActionCommandExecutor(this.target, command);

		return handler;
	}

}
