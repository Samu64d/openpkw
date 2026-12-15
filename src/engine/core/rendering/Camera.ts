//
// Camera.ts
//

import Vector3d from "../math/Vector3d.ts";

export default class Camera {

	private readonly position: Vector3d;
	private readonly targetPosition: Vector3d;
	private readonly xAxis: Vector3d;
	private readonly yAxis: Vector3d;
	private readonly zAxis: Vector3d;
	private readonly upDirection: Vector3d;
	private readonly matrix: number[];
	private matrixValid: boolean;

	public constructor(position: Vector3d = Vector3d.ZERO()) {
		this.position = position.clone();
		this.targetPosition = new Vector3d();
		this.xAxis = new Vector3d();
		this.yAxis = new Vector3d();
		this.zAxis = new Vector3d();
		this.upDirection = Vector3d.UP();
		this.matrix = new Array<number>(16);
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

	public getMatrix(): readonly number[] {
		if (this.matrixValid == false) {
			this.updateMatrix();
		}

		return this.matrix;
	}

	private updateMatrix(): void {
		this.zAxis.setWith(this.position).subWith(this.targetPosition).normalize();
		this.xAxis.setWith(this.upDirection).cross(this.zAxis).normalize();
		this.yAxis.setWith(this.zAxis).cross(this.xAxis).normalize();

		this.matrix[0] = this.xAxis.getX();
		this.matrix[1] = this.yAxis.getX();
		this.matrix[2] = this.zAxis.getX();
		this.matrix[3] = 0.0;
		this.matrix[4] = this.xAxis.getY();
		this.matrix[5] = this.yAxis.getY();
		this.matrix[6] = this.zAxis.getY();
		this.matrix[7] = 0.0;
		this.matrix[8] = this.xAxis.getZ();
		this.matrix[9] = this.yAxis.getZ();
		this.matrix[10] = this.zAxis.getZ();
		this.matrix[11] = 0.0;
		this.matrix[12] = -this.xAxis.dot(this.position);
		this.matrix[13] = -this.yAxis.dot(this.position);
		this.matrix[14] = -this.zAxis.dot(this.position);
		this.matrix[15] = 1.0;

		this.matrixValid = true;
	}

	private invalidateMatrix(): void {
		this.matrixValid = false;
	}

}
