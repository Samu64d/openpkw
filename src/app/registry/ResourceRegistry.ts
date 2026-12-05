//
// ResourceRegistry.ts
//

import Exception from "../../engine/core/exception/Exception.ts";
import Resource from "../resource/Resource.ts";

export default abstract class ResourceRegistry<T extends Resource> {

	private readonly map: Map<string, T> = new Map<string, T>();

	public constructor() {
		this.map = new Map<string, T>();
	}

	public registry<K extends Resource.ResourceBuilder<T>>(builder: K): void {
		const resource: T = builder.build();
		const name: string = resource.getName();

		if (this.map.has(name) == true) {
			throw new Exception("Another resource was already registered with the same name");
		}

		this.map.set(name, resource);
	}

	public get(name: string): T {
		if (this.map.has(name) == false) {
			throw new Exception("Unknown resource name: " + name);
		}

		return this.map.get(name) as T;
	}

	public getAll(): Map<string, T> {
		return this.map;
	}

}
