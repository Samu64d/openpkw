//
// Tile.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";
import Supplier from "../../engine/core/common/Supplier.ts";
import Image from "../../engine/core/resource/Image.ts";
import Mesh from "../../engine/core/resource/Mesh.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import SpritesheetImageSlicer from "../../engine/core/util/SpritesheetImageSlicer.ts";
import InvalidOperationException from "../../engine/core/exception/InvalidOperationException.ts";
import ResourceFile from "./ResourceFile.ts";
import RenderableResource from "./RenderableResource.ts";

@Record()
class Tile extends RenderableResource {

	public static readonly BUILDER: Supplier<Tile.TileBuilder> = (): Tile.TileBuilder => {
		return new Tile.TileBuilder();
	};

	public constructor(name: string, model: Mesh, textureList: Image[], programName: string) {
		super(name, model, textureList, programName);
	}

}

namespace Tile {

	export class TileBuilder extends RenderableResource.RenderableBuilder {

		private static readonly GROUP_NAME: string = "tile";

		private static readonly DEFAULT_PROGRAM_NAME: string = "terrain";

		protected atlasElementSize: Nullable<number>;

		public constructor() {
			super(TileBuilder.GROUP_NAME);

			this.atlasElementSize = null;
		}

		public override build(): Tile {
			if (this.name == null) {
				throw new InvalidOperationException("Tile name was not provided");
			}
			if (this.modelName == null) {
				throw new InvalidOperationException("Model name was not provided");
			}
			if (this.textureName == null) {
				throw new InvalidOperationException("Texture name was not provided");
			}

			const model: Mesh = ResourceFile.loadModel(this.modelName, this.groupName);
			const texture: Image = ResourceFile.loadTexture(this.textureName, this.groupName);
			let textureList: Image[];

			if (this.atlasElementSize != null) {
				const spritesheetSlicer: SpritesheetImageSlicer = new SpritesheetImageSlicer(this.atlasElementSize, SpritesheetImageSlicer.LayoutOrder.ROW_MAJOR);

				textureList = spritesheetSlicer.slice(texture);
			} else {
				textureList = [texture];
			}

			const programName: string = this.programName ?? TileBuilder.DEFAULT_PROGRAM_NAME;

			return new Tile(this.name, model, textureList, programName);
		}

		public withTextureAtlasing(atlasElementSize: number): this {
			this.atlasElementSize = atlasElementSize;
			return this;
		}

	}

}

export default Tile;
