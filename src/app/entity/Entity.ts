//
// Entity.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";

export default abstract class Entity {

	protected readonly name: string;
	protected readonly position: Vector3d;
	protected direction: Direction2d;

	public constructor(name: string, initialPosition: Vector3d, initialDirection: Direction2d) {
		this.name = name;
		this.position = initialPosition.clone();
		this.direction = initialDirection;
	}

	public getName(): string {
		return this.name;
	}

	public getPosition(): Vector3d {
		return this.position.clone();
	}

	public setPosition(position: Vector3d): void {
		this.position.setWith(position);
	}

	public getDirection(): Direction2d {
		return this.direction;
	}

	public setDirection(direction: Direction2d): void {
		this.direction = direction;
	}

	public abstract update(time: TimeProvider): void;

}
