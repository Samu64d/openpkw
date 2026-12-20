//
// StringHelper.ts
//

import Nullable from "../common/Nullable.ts";

export default class StringHelper {

	public static emptyToNull(value: Nullable<string>): Nullable<string> {
		if (value == null || value.trim().length == 0) {
			return null;
		}

		return value;
	}

	public static joinExcludeEmptyOrNull(valueList: Nullable<string>[], separator: string): Nullable<string> {
		const notEmptyList: string[] = new Array<string>();

		valueList.filter((value: Nullable<string>) => {
			const notEmpty: Nullable<string> = StringHelper.emptyToNull(value);

			if (notEmpty != null) {
				notEmptyList.push(notEmpty);
			}
		});

		if (notEmptyList.length == 0) {
			return null;
		}

		return notEmptyList.join(separator);
	}

	private constructor() {
	}

}
