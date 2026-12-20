//
// InterlaceMethod.ts
//

import ImmutableArray from "../../../common/ImmutableArray.ts";

enum InterlaceMethod {
	NONE = 0,
	ADAM_7 = 1
}

namespace InterlaceMethod {

	const VALUES: ImmutableArray<InterlaceMethod> = ImmutableArray.OF([
		InterlaceMethod.NONE,
		InterlaceMethod.ADAM_7
	]);

	export function getValues(): ImmutableArray<InterlaceMethod> {
		return VALUES;
	}

	export function is(value: unknown): value is InterlaceMethod {
		return VALUES.includes(value as InterlaceMethod) == true;
	}

}

export default InterlaceMethod;
