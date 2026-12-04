//
// IndexedImageListAnimation.ts
//

import Image from "../resource/Image.ts";
import FrameAnimation from "./FrameAnimation.ts";

export default class IndexedImageListAnimation extends FrameAnimation {

	private readonly imageList: Image[];

	public constructor(imageList: Image[], frameTime: number) {
		super(imageList.length, frameTime);

		this.imageList = imageList;
	}

	public getImageList(): Image[] {
		return this.imageList;
	}

	public getCurrentFrameImage(): Image {
		const index: number = this.getCurrentFrame();
		const image: Image = this.imageList[index];

		return image;
	}

}
