//
// ColorType.ts
//

import ReadonlyRecord from "../../../common/ReadonlyRecord.ts";

enum ColorType {
	GRAYSCALE = 0,
	TRUECOLOR = 2,
	INDEXED = 3,
	ALPHA_GRAYSCALE = 4,
	ALPHA_TRUECOLOR = 6
}

namespace ColorType {

	const COLOR_TYPE_TO_CHANNEL_COUNT_MAP: ReadonlyRecord<ColorType, number> = {
		[ColorType.GRAYSCALE]: 1,
		[ColorType.TRUECOLOR]: 3,
		[ColorType.INDEXED]: 1,
		[ColorType.ALPHA_GRAYSCALE]: 2,
		[ColorType.ALPHA_TRUECOLOR]: 4
	};

	const COLOR_TYPE_TO_DEPTH_VALUE_LIST_MAP: ReadonlyRecord<ColorType, readonly number[]> = {
		[ColorType.GRAYSCALE]: [1, 2, 4, 8, 16],
		[ColorType.TRUECOLOR]: [8, 16],
		[ColorType.INDEXED]: [1, 2, 4, 8],
		[ColorType.ALPHA_GRAYSCALE]: [8, 16],
		[ColorType.ALPHA_TRUECOLOR]: [8, 16]
	};

	export function is(value: unknown): value is ColorType {
		return value === ColorType.GRAYSCALE
			|| value === ColorType.TRUECOLOR
			|| value === ColorType.INDEXED
			|| value === ColorType.ALPHA_GRAYSCALE
			|| value === ColorType.ALPHA_TRUECOLOR;
	}

	export function getChannelCount(colorType: ColorType): number {
		return COLOR_TYPE_TO_CHANNEL_COUNT_MAP[colorType];
	}

	export function allowDepth(colorType: ColorType, depth: number): boolean {
		return COLOR_TYPE_TO_DEPTH_VALUE_LIST_MAP[colorType].includes(depth);
	}

}

export default ColorType;
