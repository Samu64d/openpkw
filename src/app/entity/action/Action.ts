//
// Action.ts
//

import ImmutableArray from "../../../engine/core/common/ImmutableArray.ts";
import ReadonlyRecord from "../../../engine/core/common/ReadonlyRecord.ts";

enum Action {
	NONE,
	FACE,
	WALK,
	RUN
}

namespace Action {

	const VALUES: ImmutableArray<Action> = ImmutableArray.OF([
		Action.NONE,
		Action.FACE,
		Action.WALK,
		Action.RUN
	]);

	const ACTION_TO_STRING_MAP: ReadonlyRecord<Action, string> = {
		[Action.NONE]: "none",
		[Action.FACE]: "face",
		[Action.WALK]: "walk",
		[Action.RUN]: "run"
	};

	export function getValues(): ImmutableArray<Action> {
		return VALUES;
	}

	export function is(value: unknown): value is Action {
		return VALUES.includes(value as Action) == true;
	}

	export function toString(action: Action): string {
		return ACTION_TO_STRING_MAP[action];
	}

}

export default Action;
