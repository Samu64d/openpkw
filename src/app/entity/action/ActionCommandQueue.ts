//
// ActionCommandQueue.ts
//

import Nullable from "../../../engine/core/common/Nullable.ts";
import Exception from "../../../engine/core/exception/Exception.ts";
import ActionCommand from "./ActionCommand.ts";

export default class ActionCommandQueue {

	private readonly actionList: ActionCommand[];

	public constructor() {
		this.actionList = new Array<ActionCommand>();
	}

	public isEmpty(): boolean {
		return this.actionList.length == 0;
	}

	public getLength(): number {
		return this.actionList.length;
	}

	public push(command: ActionCommand): void {
		this.actionList.push(command);
	}

	public pop(): ActionCommand {
		if (this.isEmpty() == true) {
			throw new Exception("Cannot pop from an empty action command queue");
		}

		return this.actionList.splice(0, 1)[0];
	}

	public getFirst(): Nullable<ActionCommand> {
		return this.actionList.at(0) ?? null;
	}

	public getLast(): Nullable<ActionCommand> {
		return this.actionList.at(-1) ?? null;
	}

}
