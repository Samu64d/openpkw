//
// Resource.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";

abstract class Resource {

	protected readonly name: string;

	public constructor(name: string) {
		this.name = name;
	}

	public getName(): string {
		return this.name;
	}

}

namespace Resource {

	export abstract class ResourceBuilder<T extends Resource> {

		protected name: Nullable<string>;

		public constructor() {
			this.name = null;
		}

		public withName(name: string): this {
			this.name = name;
			return this;
		}

		public abstract build(): T;

	}

}

export default Resource;
