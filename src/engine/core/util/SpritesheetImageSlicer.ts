//
// SpritesheetImageSlicer.ts
//

import Image from "../resource/Image.ts";
import ArgumentException from "../exception/ArgumentException.ts";
import ArgumentOutOfRangeException from "../exception/ArgumentOutOfRangeException.ts";

class SpritesheetImageSlicer {

	private readonly tileSize: number;
	private readonly layoutOrder: SpritesheetImageSlicer.LayoutOrder;

	public constructor(tileSize: number, layoutOrder: SpritesheetImageSlicer.LayoutOrder = SpritesheetImageSlicer.LayoutOrder.ROW_MAJOR) {
		ArgumentOutOfRangeException.throwIfLessThan(tileSize, 1, "tileSize");

		this.tileSize = tileSize;
		this.layoutOrder = layoutOrder;
	}

	public getTileSize(): number {
		return this.tileSize;
	}

	public getLayoutOrder(): SpritesheetImageSlicer.LayoutOrder {
		return this.layoutOrder;
	}

	public slice(image: Image): Image[] {
		if (image.getWidth() % this.tileSize != 0) {
			throw new ArgumentException("Image width value must be divisible by tile size", "image");
		}
		if (image.getHeight() % this.tileSize != 0) {
			throw new ArgumentException("Image height value must be divisible by tile size", "image");
		}

		const spritesheetWidth: number = image.getWidth() / this.tileSize;
		const spritesheetHeight: number = image.getHeight() / this.tileSize;
		const spritesheetArea: number = spritesheetWidth * spritesheetHeight;
		const tileList: Image[] = new Array<Image>(spritesheetArea);
		const resolver: SpritesheetImageSlicer.SliceCoordResolver = new SpritesheetImageSlicer.SliceCoordResolver(this.layoutOrder, spritesheetWidth, spritesheetHeight, this.tileSize);

		for (let i: number = 0; i < spritesheetArea; i++) {
			const coords: [x: number, y: number] = resolver.resolve(i);

			tileList[i] = image.slice(coords[0], coords[1], this.tileSize, this.tileSize);
		}

		return tileList;
	}

}

namespace SpritesheetImageSlicer {

	export const enum LayoutOrder {
		ROW_MAJOR,
		COLUMN_MAJOR
	}

	export class SliceCoordResolver {

		private readonly layoutOrder: LayoutOrder;
		private readonly tileSize: number;
		private readonly primarySideLength: number;

		public constructor(layoutOrder: LayoutOrder, width: number, height: number, tileSize: number) {
			this.layoutOrder = layoutOrder;
			this.tileSize = tileSize;
			this.primarySideLength = layoutOrder == LayoutOrder.ROW_MAJOR ? width : height;
		}

		public resolve(index: number): [x: number, y: number] {
			const col: number = (index % this.primarySideLength) * this.tileSize;
			const row: number = Math.floor(index / this.primarySideLength) * this.tileSize;

			return this.layoutOrder == LayoutOrder.ROW_MAJOR ? [col, row] : [row, col];
		}

	}

}

export default SpritesheetImageSlicer;
