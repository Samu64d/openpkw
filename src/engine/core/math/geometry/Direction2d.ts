//
// Direction2d.ts
//

import Supplier from "../../common/Supplier.ts";
import ReadonlyRecord from "../../common/ReadonlyRecord.ts";
import Vector2d from "../Vector2d.ts";
import Direction3d from "./Direction3d.ts";

enum Direction2d {
	NORTH,
	EAST,
	SOUTH,
	WEST
}

namespace Direction2d {

	const DIRECTION_TO_OPPOSITE_DIRECTION_MAP: ReadonlyRecord<Direction2d, Direction2d> = {
		[Direction2d.NORTH]: Direction2d.SOUTH,
		[Direction2d.EAST]: Direction2d.WEST,
		[Direction2d.SOUTH]: Direction2d.NORTH,
		[Direction2d.WEST]: Direction2d.EAST
	};

	const DIRECTION_TO_3D_DIRECTION_MAP: ReadonlyRecord<Direction2d, Direction3d> = {
		[Direction2d.NORTH]: Direction3d.NORTH,
		[Direction2d.EAST]: Direction3d.EAST,
		[Direction2d.SOUTH]: Direction3d.SOUTH,
		[Direction2d.WEST]: Direction3d.WEST
	};

	const DIRECTION_TO_VECTOR_SUPPLIER_MAP: ReadonlyRecord<Direction2d, Supplier<Vector2d>> = {
		[Direction2d.NORTH]: Vector2d.NORTH,
		[Direction2d.EAST]: Vector2d.EAST,
		[Direction2d.SOUTH]: Vector2d.SOUTH,
		[Direction2d.WEST]: Vector2d.WEST
	};

	const DIRECTION_TO_STRING_MAP: ReadonlyRecord<Direction2d, string> = {
		[Direction2d.NORTH]: "north",
		[Direction2d.EAST]: "east",
		[Direction2d.SOUTH]: "south",
		[Direction2d.WEST]: "west"
	};

	export function getOpposite(direction: Direction2d): Direction2d {
		return DIRECTION_TO_OPPOSITE_DIRECTION_MAP[direction];
	}

	export function get3d(direction: Direction2d): Direction3d {
		return DIRECTION_TO_3D_DIRECTION_MAP[direction];
	}

	export function getVector(direction: Direction2d): Vector2d {
		return DIRECTION_TO_VECTOR_SUPPLIER_MAP[direction]();
	}

	export function toString(direction: Direction2d): string {
		return DIRECTION_TO_STRING_MAP[direction];
	}

}

export default Direction2d;
