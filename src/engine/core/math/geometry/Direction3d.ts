//
// Direction3d.ts
//

import Supplier from "../../common/Supplier.ts";
import ImmutableArray from "../../common/ImmutableArray.ts";
import ReadonlyRecord from "../../common/ReadonlyRecord.ts";
import Vector3d from "../Vector3d.ts";

enum Direction3d {
	NORTH = 0,
	EAST = 1,
	SOUTH = 2,
	WEST = 3,
	UP = 4,
	DOWN = 5
}

namespace Direction3d {

	const VALUES: ImmutableArray<Direction3d> = ImmutableArray.OF([
		Direction3d.NORTH,
		Direction3d.EAST,
		Direction3d.SOUTH,
		Direction3d.WEST,
		Direction3d.UP,
		Direction3d.DOWN
	]);

	const DIRECTION_TO_OPPOSITE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.SOUTH,
		[Direction3d.EAST]: Direction3d.WEST,
		[Direction3d.SOUTH]: Direction3d.NORTH,
		[Direction3d.WEST]: Direction3d.EAST,
		[Direction3d.UP]: Direction3d.DOWN,
		[Direction3d.DOWN]: Direction3d.UP
	};

	const DIRECTION_TO_ROTATED_X_CLOCKWISE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.DOWN,
		[Direction3d.EAST]: Direction3d.EAST,
		[Direction3d.SOUTH]: Direction3d.UP,
		[Direction3d.WEST]: Direction3d.WEST,
		[Direction3d.UP]: Direction3d.NORTH,
		[Direction3d.DOWN]: Direction3d.SOUTH
	};

	const DIRECTION_TO_ROTATED_X_COUNTERCLOCKWISE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.UP,
		[Direction3d.EAST]: Direction3d.EAST,
		[Direction3d.SOUTH]: Direction3d.DOWN,
		[Direction3d.WEST]: Direction3d.WEST,
		[Direction3d.UP]: Direction3d.SOUTH,
		[Direction3d.DOWN]: Direction3d.NORTH
	};

	const DIRECTION_TO_ROTATED_Y_CLOCKWISE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.EAST,
		[Direction3d.EAST]: Direction3d.SOUTH,
		[Direction3d.SOUTH]: Direction3d.WEST,
		[Direction3d.WEST]: Direction3d.NORTH,
		[Direction3d.UP]: Direction3d.UP,
		[Direction3d.DOWN]: Direction3d.DOWN
	};

	const DIRECTION_TO_ROTATED_Y_COUNTERCLOCKWISE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.WEST,
		[Direction3d.EAST]: Direction3d.NORTH,
		[Direction3d.SOUTH]: Direction3d.EAST,
		[Direction3d.WEST]: Direction3d.SOUTH,
		[Direction3d.UP]: Direction3d.UP,
		[Direction3d.DOWN]: Direction3d.DOWN
	};

	const DIRECTION_TO_ROTATED_Z_CLOCKWISE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.NORTH,
		[Direction3d.EAST]: Direction3d.DOWN,
		[Direction3d.SOUTH]: Direction3d.SOUTH,
		[Direction3d.WEST]: Direction3d.UP,
		[Direction3d.UP]: Direction3d.EAST,
		[Direction3d.DOWN]: Direction3d.WEST
	};

	const DIRECTION_TO_ROTATED_Z_COUNTERCLOCKWISE_DIRECTION_MAP: ReadonlyRecord<Direction3d, Direction3d> = {
		[Direction3d.NORTH]: Direction3d.NORTH,
		[Direction3d.EAST]: Direction3d.UP,
		[Direction3d.SOUTH]: Direction3d.SOUTH,
		[Direction3d.WEST]: Direction3d.DOWN,
		[Direction3d.UP]: Direction3d.WEST,
		[Direction3d.DOWN]: Direction3d.EAST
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

	export function getValues(): ImmutableArray<Direction3d> {
		return VALUES;
	}

	export function is(value: unknown): value is Direction3d {
		return VALUES.includes(value as Direction3d) == true;
	}

	export function getOpposite(direction: Direction3d): Direction3d {
		return DIRECTION_TO_OPPOSITE_DIRECTION_MAP[direction];
	}

	export function rotateXClockwise(direction: Direction3d): Direction3d {
		return DIRECTION_TO_ROTATED_X_CLOCKWISE_DIRECTION_MAP[direction];
	}

	export function rotateXCounterclockwise(direction: Direction3d): Direction3d {
		return DIRECTION_TO_ROTATED_X_COUNTERCLOCKWISE_DIRECTION_MAP[direction];
	}

	export function rotateYClockwise(direction: Direction3d): Direction3d {
		return DIRECTION_TO_ROTATED_Y_CLOCKWISE_DIRECTION_MAP[direction];
	}

	export function rotateYCounterclockwise(direction: Direction3d): Direction3d {
		return DIRECTION_TO_ROTATED_Y_COUNTERCLOCKWISE_DIRECTION_MAP[direction];
	}

	export function rotateZClockwise(direction: Direction3d): Direction3d {
		return DIRECTION_TO_ROTATED_Z_CLOCKWISE_DIRECTION_MAP[direction];
	}

	export function rotateZCounterclockwise(direction: Direction3d): Direction3d {
		return DIRECTION_TO_ROTATED_Z_COUNTERCLOCKWISE_DIRECTION_MAP[direction];
	}

	export function toVector(direction: Direction3d): Vector3d {
		return DIRECTION_TO_VECTOR_SUPPLIER_MAP[direction]();
	}

	export function toOppositeVector(direction: Direction3d): Vector3d {
		return DIRECTION_TO_VECTOR_SUPPLIER_MAP[getOpposite(direction)]();
	}

	export function toString(direction: Direction3d): string {
		return DIRECTION_TO_STRING_MAP[direction];
	}

}

export default Direction3d;
