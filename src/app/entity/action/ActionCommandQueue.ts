//
// ActionCommandQueue.ts
//

import Exception from "../../../engine/core/exception/Exception.ts";
import ActionCommand from "./ActionCommand.ts";

export default class ActionCommandQueue {

	private readonly actionList: ActionCommand[];

	public constructor() {
		this.actionList = new Array<ActionCommand>();
	}

	public getLength(): number {
		return this.actionList.length;
	}

	public isEmpty(): boolean {
		return this.actionList.length == 0;
	}

	public push(actionCommand: ActionCommand): void {
		this.actionList.push(actionCommand);
	}

	public pop(): ActionCommand {
		if (this.isEmpty() == true) {
			throw new Exception("Cannot pop from an empty action command queue");
		}

		return this.actionList.splice(0, 1)[0];
	}

}
