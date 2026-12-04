//
// Sprite.ts
//

import Supplier from "../../engine/core/common/Supplier.ts";
import Image from "../../engine/core/resource/Image.ts";
import Mesh from "../../engine/core/resource/Mesh.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import SpritesheetImageSlicer from "../../engine/core/util/SpritesheetImageSlicer.ts";
import InvalidOperationException from "../../engine/core/exception/InvalidOperationException.ts";
import ResourceFile from "./ResourceFile.ts";
import RenderableResource from "./RenderableResource.ts";

@Record()
class Sprite extends RenderableResource {

	public static readonly BUILDER: Supplier<Sprite.SpriteBuilder> = (): Sprite.SpriteBuilder => {
		return new Sprite.SpriteBuilder();
	};

	public constructor(name: string, model: Mesh, textureList: Image[], programName: string) {
		super(name, model, textureList, programName);
	}

}

namespace Sprite {

	export class SpriteBuilder extends RenderableResource.RenderableBuilder {

		private static readonly GROUP_NAME: string = "sprite";

		private static readonly DEFAULT_PROGRAM_NAME: string = "sprite";

		private static readonly DEFAULT_ATLAS_ELEMENT_SIZE: number = 32;

		protected atlasElementSize: number;

		public constructor() {
			super(SpriteBuilder.GROUP_NAME);

			this.atlasElementSize = SpriteBuilder.DEFAULT_ATLAS_ELEMENT_SIZE;
		}

		public override withModel(modelName: string): this {
			throw new InvalidOperationException("Sprite model cannot be set");
		}

		public override build(): Sprite {
			if (this.name == null) {
				throw new InvalidOperationException("Sprite name was not provided");
			}
			if (this.textureName == null) {
				throw new InvalidOperationException("Texture name was not provided");
			}

			const model: Mesh = Mesh.PLANE(0.35, 0.35);
			const texture: Image = ResourceFile.loadTexture(this.textureName, this.groupName);
			const spritesheetSlicer: SpritesheetImageSlicer = new SpritesheetImageSlicer(this.atlasElementSize, SpritesheetImageSlicer.LayoutOrder.ROW_MAJOR);
			const textureList: Image[] = spritesheetSlicer.slice(texture);
			const programName: string = this.programName ?? SpriteBuilder.DEFAULT_PROGRAM_NAME;

			return new Sprite(this.name, model, textureList, programName);
		}

		public withTextureAtlasing(atlasElementSize: number): this {
			this.atlasElementSize = atlasElementSize;
			return this;
		}

	}

}

export default Sprite;
