//
// Action.ts
//

import ReadonlyRecord from "../../../engine/core/common/ReadonlyRecord.ts";

enum Action {
	NONE,
	FACE,
	WALK,
	RUN
}

namespace Action {

	const ACTION_TO_STRING_MAP: ReadonlyRecord<Action, string> = {
		[Action.NONE]: "none",
		[Action.FACE]: "face",
		[Action.WALK]: "walk",
		[Action.RUN]: "run"
	};

	export function toString(Action: Action): string {
		return ACTION_TO_STRING_MAP[Action];
	}

}

export default Action;
