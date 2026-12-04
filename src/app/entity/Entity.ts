//
// Entity.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";

export default class Entity {

	private position: Vector3d;
	private velocity: Vector3d;

	public constructor() {
		this.position = new Vector3d();
		this.velocity = new Vector3d();
	}

	public getPosition(): Vector3d {
		return this.position;
	}

	public getVelocity(): Vector3d {
		return this.velocity;
	}

}
