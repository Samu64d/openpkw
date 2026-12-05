//
// Action.ts
//

import ReadonlyRecord from "../../engine/core/common/ReadonlyRecord.ts";

enum Action {
	STAND,
	WALK,
	RUN
}

namespace Action {

	const ACTION_TO_STRING_MAP: ReadonlyRecord<Action, string> = {
		[Action.STAND]: "stand",
		[Action.WALK]: "walk",
		[Action.RUN]: "run"
	};

	export function toString(action: Action): string {
		return ACTION_TO_STRING_MAP[action];
	}

}

export default Action;
