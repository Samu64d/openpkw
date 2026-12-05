//
// Vector2d.ts
//

import Nullable from "../common/Nullable.ts";
import Supplier from "../common/Supplier.ts";
import ArithmeticException from "../exception/ArithmeticException.ts";
import Direction2d from "./geometry/Direction2d.ts";
import MathHelper from "./MathHelper.ts";

export default class Vector2d {

	public static readonly ZERO: Supplier<Vector2d> = (): Vector2d => {
		return new Vector2d(0, 0);
	};

	public static readonly ONE: Supplier<Vector2d> = (): Vector2d => {
		return new Vector2d(1, 1);
	};

	public static readonly NORTH: Supplier<Vector2d> = (): Vector2d => {
		return new Vector2d(0, 1);
	};

	public static readonly EAST: Supplier<Vector2d> = (): Vector2d => {
		return new Vector2d(1, 0);
	};

	public static readonly SOUTH: Supplier<Vector2d> = (): Vector2d => {
		return new Vector2d(0, -1);
	};

	public static readonly WEST: Supplier<Vector2d> = (): Vector2d => {
		return new Vector2d(-1, 0);
	};

	public static lerp(vector0: Vector2d, vector1: Vector2d, t: number): Vector2d {
		const x: number = MathHelper.lerp(vector0.x, vector1.x, t);
		const y: number = MathHelper.lerp(vector0.y, vector1.y, t);

		return new Vector2d(x, y);
	}

	private x: number;
	private y: number;
	private length: Nullable<number>;

	public constructor(x: number = 0, y: number = 0) {
		this.x = x;
		this.y = y;
		this.length = null;
	}

	public getX(): number {
		return this.x;
	}

	public setX(x: number): Vector2d {
		return this.set(x, this.y);
	}

	public getY(): number {
		return this.y;
	}

	public setY(y: number): Vector2d {
		return this.set(this.x, y);
	}

	public set(x: number, y: number): Vector2d {
		this.x = x;
		this.y = y;
		this.length = null;
		return this;
	}

	public setWith(vector2d: Vector2d): Vector2d {
		return this.set(vector2d.x, vector2d.y);
	}

	public addX(x: number): Vector2d {
		return this.set(this.x + x, this.y);
	}

	public addY(y: number): Vector2d {
		return this.set(this.x, this.y + y);
	}

	public add(x: number, y: number): Vector2d {
		return this.set(this.x + x, this.y + y);
	}

	public addWith(vector2d: Vector2d): Vector2d {
		return this.set(this.x + vector2d.x, this.y + vector2d.y);
	}

	public subX(x: number): Vector2d {
		return this.set(this.x - x, this.y);
	}

	public subY(y: number): Vector2d {
		return this.set(this.x, this.y - y);
	}

	public sub(x: number, y: number): Vector2d {
		return this.set(this.x - x, this.y - y);
	}

	public subWith(vector2d: Vector2d): Vector2d {
		return this.set(this.x - vector2d.x, this.y - vector2d.y);
	}

	public mul(value: number): Vector2d {
		return this.set(this.x * value, this.y * value);
	}

	public div(value: number): Vector2d {
		if (value == 0) {
			throw new ArithmeticException("Cannot divide by zero");
		}

		return this.set(this.x / value, this.y / value);
	}

	public negateX(): Vector2d {
		return this.set(-this.x, this.y);
	}

	public negateY(): Vector2d {
		return this.set(this.x, -this.y);
	}

	public negate(): Vector2d {
		return this.set(-this.x, -this.y);
	}

	public lerpWith(vector: Vector2d, t: number): Vector2d {
		const x: number = MathHelper.lerp(this.x, vector.x, t);
		const y: number = MathHelper.lerp(this.y, vector.y, t);

		return this.set(x, y);
	}

	public offset(direction: Direction2d): Vector2d {
		return this.addWith(Direction2d.getVector(direction));
	}

	public normalize(): Vector2d {
		const length: number = this.getLength();

		if (length != 0) {
			this.x /= length;
			this.y /= length;
			this.length = 1;
		}

		return this;
	}

	public getLength(): number {
		if (this.length == null) {
			this.length = Math.hypot(this.x, this.y);
		}

		return this.length;
	}

	public getLengthSquared(): number {
		return this.x * this.x + this.y * this.y;
	}

	public getDistance(vector2d: Vector2d): number {
		return Math.hypot(this.x - vector2d.x, this.y - vector2d.y);
	}

	public getDistanceSquared(vector2d: Vector2d): number {
		const x: number = this.x - vector2d.x;
		const y: number = this.y - vector2d.y;

		return x * x + y * y;
	}

	public dot(vector2d: Vector2d): number {
		return this.x * vector2d.x + this.y * vector2d.y;
	}

	public clone(): Vector2d {
		const vector2d: Vector2d = new Vector2d(this.x, this.y);

		vector2d.length = this.length;
		return vector2d;
	}

	public equals(vector2d: Vector2d): boolean {
		return this === vector2d || (this.x == vector2d.x && this.y == vector2d.y);
	}

	public toString(): string {
		return "(" + this.x + ", " + this.y + ")";
	}

}
