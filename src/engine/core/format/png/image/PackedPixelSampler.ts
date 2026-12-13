//
// PackedPixelSampler.ts
//

import MathHelper from "../../../math/MathHelper.ts";
import BaseByteBuffer from "../../../io/buffer/BaseByteBuffer.ts";
import ArgumentException from "../../../exception/ArgumentException.ts";
import ArgumentOutOfRangeException from "../../../exception/ArgumentOutOfRangeException.ts";

export default class PackedPixelSampler {

	private readonly depth: number;
	private readonly width: number;
	private readonly height: number;
	private readonly bytesPerRow: number;
	private readonly mask: number;

	public constructor(depth: number, width: number, height: number) {
		ArgumentOutOfRangeException.throwIfLessThan(depth, 1, "depth");
		ArgumentOutOfRangeException.throwIfGreaterThan(depth, 8, "depth");
		if (MathHelper.isPowerOfTwo(depth) == false) {
			throw new ArgumentException("Depth value must be a power of 2", "depth");
		}
		ArgumentOutOfRangeException.throwIfLessThan(width, 1, "width");
		ArgumentOutOfRangeException.throwIfLessThan(height, 1, "height");

		this.depth = depth;
		this.width = width;
		this.height = height;
		this.bytesPerRow = Math.ceil((this.width * this.depth) / 8);
		this.mask = (1 << this.depth) - 1;
	}

	public getDepth(): number {
		return this.depth;
	}

	public getWidth(): number {
		return this.width;
	}

	public getHeight(): number {
		return this.height;
	}

	public getPixel(src: BaseByteBuffer, x: number, y: number): number {
		const bitRowOffset: number = x * this.depth;
		const byteIndex: number = y * this.bytesPerRow + (bitRowOffset >> 3);
		const byteValue: number = src.get(byteIndex);
		const shift: number = 8 - (bitRowOffset & 7) - this.depth;

		return (byteValue >> shift) & this.mask;
	}

	public getCombinedPixel(src0: BaseByteBuffer, x0: number, y0: number, src1: BaseByteBuffer, bytesPerRow1: number, x1: number, y1: number): number {
		const value0: number = this.getPixel(src0, x0, y0);
		const bitRowOffset1: number = x1 * this.depth;
		const byteIndex1: number = y1 * bytesPerRow1 + (bitRowOffset1 >> 3);
		const byteValue1: number = src1.get(byteIndex1);
		const shift: number = 8 - (bitRowOffset1 & 7) - this.depth;
		const clearMask: number = ~(this.mask << shift) & 0xFF;

		return (byteValue1 & clearMask) | (value0 << shift);
	}

}
