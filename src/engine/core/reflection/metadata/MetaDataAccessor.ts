//
// MetadataAccessor.ts
//

import "reflect-metadata";

import Nullable from "../../common/Nullable.ts";

class MetadataAccessor<T extends object> {

	private readonly target: T;

	public constructor(target: T) {
		this.target = target;
	}

	public getTarget(): T {
		return this.target;
	}

	public has(metadata: MetadataAccessor.MetadataName): boolean {
		return Reflect.hasMetadata(metadata, this.target);
	}

	public set<V>(metadata: MetadataAccessor.MetadataName, metadataValue: V): void {
		Reflect.defineMetadata(metadata, metadataValue, this.target);
	}

	public get<V>(metadata: MetadataAccessor.MetadataName): Nullable<V> {
		return Reflect.getMetadata(metadata, this.target) ?? null;
	}

	public delete(metadata: MetadataAccessor.MetadataName): boolean {
		return Reflect.deleteMetadata(metadata, this.target);
	}

	public hasProperty(metadata: MetadataAccessor.MetadataName, propertyName: MetadataAccessor.PropertyName): boolean {
		return Reflect.hasMetadata(metadata, this.target, propertyName);
	}

	public setProperty<V>(metadata: MetadataAccessor.MetadataName, propertyName: MetadataAccessor.PropertyName, metadataValue: V): void {
		Reflect.defineMetadata(metadata, metadataValue, this.target, propertyName);
	}

	public getProperty<V>(metadata: MetadataAccessor.MetadataName, propertyName: MetadataAccessor.PropertyName): Nullable<V> {
		return Reflect.getMetadata(metadata, this.target, propertyName) ?? null;
	}

	public deleteProperty(metadata: MetadataAccessor.MetadataName, propertyName: MetadataAccessor.PropertyName): boolean {
		return Reflect.deleteMetadata(metadata, this.target, propertyName);
	}

}

namespace MetadataAccessor {

	export type PropertyName = string | symbol;

	export type MetadataName = string | symbol;

}

export default MetadataAccessor;
