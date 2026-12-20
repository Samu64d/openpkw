//
// Rectangle.ts
//

import Record from "../../reflection/decorators/Record.ts";
import ArgumentOutOfRangeException from "../../exception/ArgumentOutOfRangeException.ts";

@Record()
export default class Rectangle {

	private readonly width: number;
	private readonly height: number;
	private readonly area: number;

	public constructor(width: number, height: number) {
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(width, 0, "width");
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(height, 0, "height");

		this.width = width;
		this.height = height;
		this.area = width * height;
	}

	public getWidth(): number {
		return this.width;
	}

	public getHeight(): number {
		return this.height;
	}

	public getArea(): number {
		return this.area;
	}

	public equals(rectangle: Rectangle): boolean {
		return Object.is(rectangle, this) == true || (this.width == rectangle.width && this.height == rectangle.height);
	}

}
