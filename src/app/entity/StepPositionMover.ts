//
// GridPositionMover.ts
//

import Vector2d from "../../engine/core/math/Vector2d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";
import Entity from "./Entity.ts";
import GridDirection from "./GridDirection.ts";

export default class GridPositionMover {

	private readonly target: Entity;
	private readonly isMoving: boolean;
	private readonly targetPosition: Vector2d;

	public constructor(target: Entity) {
		this.target = target;
		this.isMoving = false;
		this.targetPosition = new Vector2d();
	}

	private update(time: TimeProvider): void {

	}

	public move(direction: GridDirection, stepCount: number): void {

	}

	public step(direction: GridDirection): void {
		this.move(direction, 1);
	}

	public stepUp(): void {
		this.move(GridDirection.UP, 1);
	}

	public stepRight(): void {
		this.move(GridDirection.RIGHT, 1);
	}

	public stepDown(): void {
		this.move(GridDirection.DOWN, 1);
	}

	public stepLeft(): void {
		this.move(GridDirection.LEFT, 1);
	}

}
