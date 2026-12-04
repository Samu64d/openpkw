//
// Prop.ts
//

import Supplier from "../../engine/core/common/Supplier.ts";
import Image from "../../engine/core/resource/Image.ts";
import Mesh from "../../engine/core/resource/Mesh.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import InvalidOperationException from "../../engine/core/exception/InvalidOperationException.ts";
import ResourceFile from "./ResourceFile.ts";
import RenderableResource from "./RenderableResource.ts";

@Record()
class Prop extends RenderableResource {

	public static readonly BUILDER: Supplier<Prop.PropBuilder> = (): Prop.PropBuilder => {
		return new Prop.PropBuilder();
	};

	public constructor(name: string, model: Mesh, textureList: Image[], programName: string) {
		super(name, model, textureList, programName);
	}

}

namespace Prop {

	export class PropBuilder extends RenderableResource.RenderableBuilder {

		private static readonly GROUP_NAME: string = "prop";

		private static readonly DEFAULT_PROGRAM_NAME: string = "terrain";

		public constructor() {
			super(PropBuilder.GROUP_NAME);
		}

		public override build(): Prop {
			if (this.name == null) {
				throw new InvalidOperationException("Prop name was not provided");
			}
			if (this.modelName == null) {
				throw new InvalidOperationException("Model name was not provided");
			}
			if (this.textureName == null) {
				throw new InvalidOperationException("Texture name was not provided");
			}

			const model: Mesh = ResourceFile.loadModel(this.modelName, this.groupName);
			const texture: Image = ResourceFile.loadTexture(this.textureName, this.groupName);
			const textureList: Image[] = [texture];
			const programName: string = this.programName ?? PropBuilder.DEFAULT_PROGRAM_NAME;

			return new Prop(this.name, model, textureList, programName);
		}

	}

}

export default Prop;
