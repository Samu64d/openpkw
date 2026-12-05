//
// Entity.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";

export default class Entity {

	protected readonly position: Vector3d;
	protected readonly velocity: Vector3d;
	protected direction: Direction2d;

	public constructor() {
		this.position = new Vector3d();
		this.velocity = new Vector3d();
		this.direction = Direction2d.SOUTH;
	}

	public getPosition(): Vector3d {
		return this.position;
	}

	public getVelocity(): Vector3d {
		return this.velocity;
	}

	public getDirection(): Direction2d {
		return this.direction;
	}

}
