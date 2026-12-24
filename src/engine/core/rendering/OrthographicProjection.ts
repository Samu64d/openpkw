//
// OrthographicProjection.ts
//

import InvalidRangeException from "../exception/InvalidRangeException.ts";
import Projection from "./Projection.ts";

export default class OrthographicProjection extends Projection {

	private left: number;
	private right: number;
	private top: number;
	private bottom: number;

	public constructor(left: number, right: number, top: number, bottom: number, nearDistance: number, farDistance: number) {
		super(nearDistance, farDistance);

		InvalidRangeException.throwIfBoundsAreEqual(left, right, "left", "right");
		InvalidRangeException.throwIfBoundsAreEqual(top, bottom, "top", "bottom");

		this.left = left;
		this.right = right;
		this.top = top;
		this.bottom = bottom;
	}

	public getLeft(): number {
		return this.left;
	}

	public setLeft(left: number): void {
		if (left == this.left) {
			return;
		}

		InvalidRangeException.throwIfBoundsAreEqual(left, this.right, "left", "right");

		this.left = left;
		this.invalidateMatrix();
	}

	public getRight(): number {
		return this.right;
	}

	public setRight(right: number): void {
		if (right == this.right) {
			return;
		}

		InvalidRangeException.throwIfBoundsAreEqual(this.left, right, "left", "right");

		this.right = right;
		this.invalidateMatrix();
	}

	public getTop(): number {
		return this.top;
	}

	public setTop(top: number): void {
		if (top == this.top) {
			return;
		}

		InvalidRangeException.throwIfBoundsAreEqual(top, this.bottom, "top", "bottom");

		this.top = top;
		this.invalidateMatrix();
	}

	public getBottom(): number {
		return this.bottom;
	}

	public setBottom(bottom: number): void {
		if (bottom == this.bottom) {
			return;
		}

		InvalidRangeException.throwIfBoundsAreEqual(this.top, bottom, "top", "bottom");

		this.bottom = bottom;
		this.invalidateMatrix();
	}

	public setZoomWithAspectRatio(zoom: number, aspectRatio: number): void {
		const halfWidth: number = zoom * aspectRatio;

		this.setLeft(-halfWidth);
		this.setRight(halfWidth);
		this.setTop(zoom);
		this.setBottom(-zoom);
	}

	protected override updateMatrix(): void {
		const left: number = this.left;
		const right: number = this.right;
		const top: number = this.top;
		const bottom: number = this.bottom;
		const near: number = this.nearDistance;
		const far: number = this.farDistance;
		const rightMLeft: number = right - left;
		const topMBottom: number = top - bottom;
		const farMNear: number = far - near;
		const a00: number = 2.0 / rightMLeft;
		const a03: number = -(right + left) / rightMLeft;
		const a11: number = 2.0 / topMBottom;
		const a13: number = -(top + bottom) / topMBottom;
		const a22: number = -2.0 / farMNear;
		const a23: number = -(far + near) / farMNear;
		const a33: number = 1.0;

		this.matrix.set(
			a00, 0.0, 0.0, a03,
			0.0, a11, 0.0, a13,
			0.0, 0.0, a22, a23,
			0.0, 0.0, 0.0, a33
		);

		super.updateMatrix();
	}

}
