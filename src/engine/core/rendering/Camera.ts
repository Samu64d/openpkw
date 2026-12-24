//
// Camera.ts
//

import Vector3d from "../math/Vector3d.ts";
import Matrix4d from "../math/Matrix4d.ts";

export default class Camera {

	private readonly position: Vector3d;
	private readonly targetPosition: Vector3d;
	private readonly xAxis: Vector3d;
	private readonly yAxis: Vector3d;
	private readonly zAxis: Vector3d;
	private readonly upDirection: Vector3d;
	private readonly matrix: Matrix4d;
	private matrixValid: boolean;

	public constructor(position: Vector3d = Vector3d.ZERO()) {
		this.position = position.clone();
		this.targetPosition = new Vector3d();
		this.xAxis = new Vector3d();
		this.yAxis = new Vector3d();
		this.zAxis = new Vector3d();
		this.upDirection = Vector3d.UP();
		this.matrix = new Matrix4d();
		this.matrixValid = false;
	}

	public getPosition(): Vector3d {
		return this.position.clone();
	}

	public setPosition(position: Vector3d): void {
		if (position.equals(this.position)) {
			return;
		}

		this.position.setWith(position);
		this.invalidateMatrix();
	}

	public getTargetPosition(): Vector3d {
		return this.targetPosition.clone();
	}

	public setTargetPosition(targetPosition: Vector3d): void {
		if (targetPosition.equals(this.targetPosition)) {
			return;
		}

		this.targetPosition.setWith(targetPosition);
		this.invalidateMatrix();
	}

	public lookAt(position: Vector3d, targetPosition: Vector3d): void {
		this.setPosition(position);
		this.setTargetPosition(targetPosition);
	}

	public getMatrix(): Matrix4d {
		if (this.matrixValid == false) {
			this.updateMatrix();
		}

		return this.matrix;
	}

	private updateMatrix(): void {
		this.zAxis.setWith(this.position).subWith(this.targetPosition).normalize();
		this.xAxis.setWith(this.upDirection).cross(this.zAxis).normalize();
		this.yAxis.setWith(this.zAxis).cross(this.xAxis).normalize();

		const a00: number = this.xAxis.getX();
		const a01: number = this.xAxis.getY();
		const a02: number = this.xAxis.getZ();
		const a03: number = -this.xAxis.dot(this.position);
		const a10: number = this.yAxis.getX();
		const a11: number = this.yAxis.getY();
		const a12: number = this.yAxis.getZ();
		const a13: number = -this.yAxis.dot(this.position);
		const a20: number = this.zAxis.getX();
		const a21: number = this.zAxis.getY();
		const a22: number = this.zAxis.getZ();
		const a23: number = -this.zAxis.dot(this.position);
		const a33: number = 1.0;

		this.matrix.set(
			a00, a01, a02, a03,
			a10, a11, a12, a13,
			a20, a21, a22, a23,
			0.0, 0.0, 0.0, a33
		);

		this.matrixValid = true;
	}

	private invalidateMatrix(): void {
		this.matrixValid = false;
	}

}
