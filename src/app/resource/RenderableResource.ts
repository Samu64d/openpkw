//
// RenderableResource.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";
import Image from "../../engine/core/resource/Image.ts";
import Mesh from "../../engine/core/resource/Mesh.ts";
import Resource from "./Resource.ts";

abstract class RenderableResource extends Resource {

	protected readonly model: Mesh;
	protected readonly textureList: Image[];
	protected readonly programName: string;

	public constructor(name: string, model: Mesh, textureList: Image[], programName: string) {
		super(name);

		this.model = model;
		this.textureList = textureList;
		this.programName = programName;
	}

	public getModel(): Mesh {
		return this.model;
	}

	public getTextureList(): Image[] {
		return this.textureList;
	}

	public getTexture(index: number): Image {
		return this.textureList[index];
	}

	public getProgramName(): string {
		return this.programName;
	}

}

namespace RenderableResource {

	export abstract class RenderableBuilder extends Resource.ResourceBuilder<RenderableResource> {

		protected readonly groupName: string;
		protected modelName: Nullable<string>;
		protected textureName: Nullable<string>;
		protected programName: Nullable<string>;

		public constructor(groupName: string) {
			super();

			this.groupName = groupName;
			this.modelName = null;
			this.textureName = null;
			this.programName = null;
		}

		public withModel(modelName: string): this {
			this.modelName = modelName;
			return this;
		}

		public withTexture(textureName: string): this {
			this.textureName = textureName;
			return this;
		}

		public withProgram(programName: string): this {
			this.programName = programName;
			return this;
		}

	}

}

export default RenderableResource;
