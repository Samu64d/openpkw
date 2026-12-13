//
// InterlaceDecoder.ts
//

import ByteBuffer from "../../../io/buffer/ByteBuffer.ts";
import SingleValueDecoder from "../../../codec/SingleValueDecoder.ts";
import CodecException from "../../../exception/CodecException.ts";
import FilterDecoder from "../filter/FilterDecoder.ts";
import PackedPixelSampler from "../image/PackedPixelSampler.ts";

export default class InterlaceDecoder extends SingleValueDecoder<ByteBuffer, ByteBuffer> {

	private static readonly ROW_START_PER_PASS_LIST: number[] = [0, 0, 4, 0, 2, 0, 1];

	private static readonly COL_START_PER_PASS_LIST: number[] = [0, 4, 0, 2, 0, 1, 0];

	private static readonly ROW_INCREMENT_PER_PASS_LIST: number[] = [8, 8, 8, 4, 4, 2, 2];

	private static readonly COL_INCREMENT_PER_PASS_LIST: number[] = [8, 8, 4, 4, 2, 2, 1];

	private readonly width: number;
	private readonly height: number;
	private readonly bitsPerPixel: number;
	private readonly bytesPerRow: number;
	private readonly destination: ByteBuffer;

	public constructor(source: ByteBuffer, width: number, height: number, bitsPerPixel: number) {
		super(source);

		this.width = width;
		this.height = height;
		this.bitsPerPixel = bitsPerPixel;
		this.bytesPerRow = Math.ceil((width * bitsPerPixel) / 8);
		this.destination = ByteBuffer.ALLOCATE(height * this.bytesPerRow);
	}

	public override decode(): ByteBuffer {
		const scanlinePixelSize: number = Math.max(1, Math.ceil(this.bitsPerPixel / 8));
		let position: number = 0;

		for (let pass: number = 0; pass < 7; pass++) {
			const rowStart: number = InterlaceDecoder.ROW_START_PER_PASS_LIST[pass];
			const colStart: number = InterlaceDecoder.COL_START_PER_PASS_LIST[pass];
			const rowIncrement: number = InterlaceDecoder.ROW_INCREMENT_PER_PASS_LIST[pass];
			const colIncrement: number = InterlaceDecoder.COL_INCREMENT_PER_PASS_LIST[pass];
			const passImageWidth: number = this.width > colStart ? Math.ceil((this.width - colStart) / colIncrement) : 0;
			const passImageHeight: number = this.height > rowStart ? Math.ceil((this.height - rowStart) / rowIncrement) : 0;

			if (passImageWidth == 0 || passImageHeight == 0) {
				continue;
			}

			const passImageScanlineCount: number = passImageHeight;
			const passImageScanlineSize: number = Math.ceil((passImageWidth * this.bitsPerPixel) / 8) + 1; // We add +1 for the filter type byte passImageWidth * bytesPerPixel + 1;
			const passImageDataSize: number = passImageScanlineCount * passImageScanlineSize;

			if (position + passImageDataSize > this.source.getCapacity()) {
				throw new CodecException("Insufficient interlaced image data for pass " + pass.toString() + ", need " + passImageDataSize.toString() + " bytes got " + (this.source.getCapacity() - position).toString());
			}

			const view: ByteBuffer = this.source.slice(position, position + passImageDataSize);
			const unfilteredData: ByteBuffer = new FilterDecoder(view, passImageScanlineCount, passImageScanlineSize, scanlinePixelSize).decode();

			try {
				this.distributePass(unfilteredData, pass, passImageWidth, passImageHeight);
				position += passImageDataSize;
			} catch (e: unknown) {
				throw new CodecException("Cannot execute distribute pass on interlaced image", e);
			} finally {
				unfilteredData.dispose();
			}
		}

		if (position != this.source.getCapacity()) {
			throw new CodecException("Unexpected trailing data after interlaced image: " + (this.source.getCapacity() - position).toString() + " bytes");
		}

		return this.destination;
	}

	private distributePass(source: ByteBuffer, pass: number, imageWidth: number, imageHeight: number): void {
		const rowStart: number = InterlaceDecoder.ROW_START_PER_PASS_LIST[pass];
		const colStart: number = InterlaceDecoder.COL_START_PER_PASS_LIST[pass];
		const rowIncrement: number = InterlaceDecoder.ROW_INCREMENT_PER_PASS_LIST[pass];
		const colIncrement: number = InterlaceDecoder.COL_INCREMENT_PER_PASS_LIST[pass];

		if (this.bitsPerPixel < 8) {
			const sampler: PackedPixelSampler = new PackedPixelSampler(this.bitsPerPixel, imageWidth, imageHeight);

			for (let y: number = 0; y < imageHeight; y++) {
				const destRowStart: number = rowStart + y * rowIncrement;

				for (let x: number = 0; x < imageWidth; x++) {
					const destColStart: number = colStart + x * colIncrement;
					const destIndex: number = destRowStart * this.bytesPerRow + ((destColStart * this.bitsPerPixel) >> 3);
					const value: number = sampler.getCombinedPixel(source, x, y, this.destination, this.bytesPerRow, destColStart, destRowStart);

					this.destination.set(destIndex, value);
				}

			}
		} else {
			const bytesPerPixel: number = this.bitsPerPixel / 8;
			const bytesPerRow: number = Math.ceil((imageWidth * this.bitsPerPixel) / 8);

			for (let y: number = 0; y < imageHeight; y++) {
				const srcRowStart: number = y * bytesPerRow;
				const destRowStart: number = (rowStart + y * rowIncrement) * this.bytesPerRow;

				for (let x: number = 0; x < imageWidth; x++) {
					const srcOffset: number = srcRowStart + x * bytesPerPixel;
					const destOffset: number = destRowStart + (colStart + x * colIncrement) * bytesPerPixel;

					for (let b: number = 0; b < bytesPerPixel; b++) {
						const value: number = source.get(srcOffset + b);

						this.destination.set(destOffset + b, value);
					}
				}
			}
		}
	}

}
