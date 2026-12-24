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
		const invFarMNear: number = 1.0 / (far - near);
		const f: number = Math.tan(Math.PI * 0.5 - this.fieldOfView * 0.5);
		const a00: number = f / this.aspectRatio;
		const a11: number = f;
		const a22: number = -(near + far) * invFarMNear;
		const a23: number = -2.0 * near * far * invFarMNear;
		const a32: number = -1.0;

		this.matrix.set(
			a00, 0.0, 0.0, 0.0,
			0.0, a11, 0.0, 0.0,
			0.0, 0.0, a22, a23,
			0.0, 0.0, a32, 0.0
		);

		super.updateMatrix();
	}

}
