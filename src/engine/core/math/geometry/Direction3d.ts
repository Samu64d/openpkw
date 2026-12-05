//
// Direction3d.ts
//

import Supplier from "../../common/Supplier.ts";
import ReadonlyRecord from "../../common/ReadonlyRecord.ts";
import Vector3d from "../Vector3d.ts";

enum Direction3d {
	NORTH,
	EAST,
	SOUTH,
	WEST,
	UP,
	DOWN
}

namespace Direction3d {

	const DIRECTION_TO_OPPOSITE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.SOUTH,
		[Direction3d.EAST]: Direction3d.WEST,
		[Direction3d.SOUTH]: Direction3d.NORTH,
		[Direction3d.WEST]: Direction3d.EAST,
		[Direction3d.UP]: Direction3d.DOWN,
		[Direction3d.DOWN]: Direction3d.UP
	};

	const DIRECTION_TO_VECTOR_SUPPLIER_MAP: ReadonlyRecord<Direction3d, Supplier<Vector3d>> = {
		[Direction3d.NORTH]: Vector3d.NORTH,
		[Direction3d.EAST]: Vector3d.EAST,
		[Direction3d.SOUTH]: Vector3d.SOUTH,
		[Direction3d.WEST]: Vector3d.WEST,
		[Direction3d.UP]: Vector3d.UP,
		[Direction3d.DOWN]: Vector3d.DOWN
	};

	const DIRECTION_TO_STRING_MAP: ReadonlyRecord<Direction3d, string> = {
		[Direction3d.NORTH]: "north",
		[Direction3d.EAST]: "east",
		[Direction3d.SOUTH]: "south",
		[Direction3d.WEST]: "west",
		[Direction3d.UP]: "up",
		[Direction3d.DOWN]: "down"
	};

	export function getOpposite(direction: Direction3d): Direction3d {
		return DIRECTION_TO_OPPOSITE_DIRECTION_MAP[direction];
	}

	export function getVector(direction: Direction3d): Vector3d {
		return DIRECTION_TO_VECTOR_SUPPLIER_MAP[direction]();
	}

	export function toString(direction: Direction3d): string {
		return DIRECTION_TO_STRING_MAP[direction];
	}

}

export default Direction3d;
