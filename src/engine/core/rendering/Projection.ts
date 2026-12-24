//
// Projection.ts
//

import Matrix4d from "../math/Matrix4d.ts";
import InvalidRangeException from "../exception/InvalidRangeException.ts";

export default abstract class Projection {

	protected nearDistance: number;
	protected farDistance: number;
	protected readonly matrix: Matrix4d;

	private matrixValid: boolean;

	public constructor(nearDistance: number, farDistance: number) {
		InvalidRangeException.throwIfBoundsAreOverlappedOrNegative(nearDistance, farDistance, "nearDistance", "farDistance");

		this.nearDistance = nearDistance;
		this.farDistance = farDistance;
		this.matrix = new Matrix4d();
		this.matrixValid = false;
	}

	public getNearDistance(): number {
		return this.nearDistance;
	}

	public setNearDistance(nearDistance: number): void {
		if (nearDistance == this.nearDistance) {
			return;
		}

		InvalidRangeException.throwIfBoundsAreOverlappedOrNegative(nearDistance, this.farDistance, "nearDistance", "farDistance");

		this.nearDistance = nearDistance;
		this.invalidateMatrix();
	}

	public getFarDistance(): number {
		return this.farDistance;
	}

	public setFarDistance(farDistance: number): void {
		if (farDistance == this.farDistance) {
			return;
		}

		InvalidRangeException.throwIfBoundsAreOverlappedOrNegative(this.nearDistance, farDistance, "nearDistance", "farDistance");

		this.farDistance = farDistance;
		this.invalidateMatrix();
	}

	public getMatrix(): Matrix4d {
		if (this.isMatrixValid() == false) {
			this.updateMatrix();
		}

		return this.matrix;
	}

	protected isMatrixValid(): boolean {
		return this.matrixValid;
	}

	protected updateMatrix(): void {
		this.matrixValid = true;
	}

	protected invalidateMatrix(): void {
		this.matrixValid = false;
	}

}
