//
// Entity.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";

export default abstract class Entity {

	private static readonly INITIAL_DIRECTION: Direction2d = Direction2d.SOUTH;

	protected readonly position: Vector3d;
	protected direction: Direction2d;

	public constructor() {
		this.position = new Vector3d();
		this.direction = Entity.INITIAL_DIRECTION;
	}

	public getPosition(): Vector3d {
		return this.position;
	}

	public getDirection(): Direction2d {
		return this.direction;
	}

	public setDirection(direction: Direction2d): void {
		this.direction = direction;
	}

	public abstract update(time: TimeProvider): void;

}
