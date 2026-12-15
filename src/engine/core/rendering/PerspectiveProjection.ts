//
// PerspectiveProjection.ts
//

import ArgumentOutOfRangeException from "../exception/ArgumentOutOfRangeException.ts";
import Projection from "./Projection.ts";

export default class PerspectiveProjection extends Projection {

	private aspectRatio: number;
	private fieldOfView: number;

	public constructor(aspectRatio: number, fieldOfView: number, nearDistance: number, farDistance: number) {
		super(nearDistance, farDistance);

		ArgumentOutOfRangeException.throwIfLessThanOrEqual(aspectRatio, 0, "aspectRatio");
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(fieldOfView, 0, "fieldOfView");
		ArgumentOutOfRangeException.throwIfGreaterThanOrEqual(fieldOfView, Math.PI, "fieldOfView");

		this.aspectRatio = aspectRatio;
		this.fieldOfView = fieldOfView;
	}

	public getAspectRatio(): number {
		return this.aspectRatio;
	}

	public setAspectRatio(aspectRatio: number): void {
		if (aspectRatio == this.aspectRatio) {
			return;
		}

		ArgumentOutOfRangeException.throwIfLessThanOrEqual(aspectRatio, 0, "aspectRatio");

		this.aspectRatio = aspectRatio;
		this.invalidateMatrix();
	}

	public getFieldOfView(): number {
		return this.fieldOfView;
	}

	public setFieldOfView(fieldOfView: number): void {
		if (fieldOfView == this.fieldOfView) {
			return;
		}

		ArgumentOutOfRangeException.throwIfLessThanOrEqual(fieldOfView, 0, "fieldOfView");
		ArgumentOutOfRangeException.throwIfGreaterThanOrEqual(fieldOfView, Math.PI, "fieldOfView");

		this.fieldOfView = fieldOfView;
		this.invalidateMatrix();
	}

	protected override updateMatrix(): void {
		const near: number = this.nearDistance;
		const far: number = this.farDistance;
		const invRange: number = -1.0 / (far - near);
		const f: number = Math.tan(Math.PI * 0.5 - this.fieldOfView * 0.5);

		this.matrix[0] = f / this.aspectRatio;
		this.matrix[1] = 0.0;
		this.matrix[2] = 0.0;
		this.matrix[3] = 0.0;
		this.matrix[4] = 0.0;
		this.matrix[5] = f;
		this.matrix[6] = 0.0;
		this.matrix[7] = 0.0;
		this.matrix[8] = 0.0;
		this.matrix[9] = 0.0;
		this.matrix[10] = (near + far) * invRange;
		this.matrix[11] = -1.0;
		this.matrix[12] = 0.0;
		this.matrix[13] = 0.0;
		this.matrix[14] = near * far * invRange * 2.0;
		this.matrix[15] = 0.0;

		super.updateMatrix();
	}

}
