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

	public has(metaDataName: MetadataAccessor.MetaDataName): boolean {
		return Reflect.hasMetadata(metaDataName, this.target);
	}

	public set<V>(metaDataName: MetadataAccessor.MetaDataName, metadataValue: V): void {
		Reflect.defineMetadata(metaDataName, metadataValue, this.target);
	}

	public get<V>(metaDataName: MetadataAccessor.MetaDataName): Nullable<V> {
		return Reflect.getMetadata(metaDataName, this.target) ?? null;
	}

	public delete(metaDataName: MetadataAccessor.MetaDataName): boolean {
		return Reflect.deleteMetadata(metaDataName, this.target);
	}

	public hasProperty(metaDataName: MetadataAccessor.MetaDataName, propertyName: MetadataAccessor.PropertyName): boolean {
		return Reflect.hasMetadata(metaDataName, this.target, propertyName);
	}

	public setProperty<V>(metaDataName: MetadataAccessor.MetaDataName, propertyName: MetadataAccessor.PropertyName, metadataValue: V): void {
		Reflect.defineMetadata(metaDataName, metadataValue, this.target, propertyName);
	}

	public getProperty<V>(metaDataName: MetadataAccessor.MetaDataName, propertyName: MetadataAccessor.PropertyName): Nullable<V> {
		return Reflect.getMetadata(metaDataName, this.target, propertyName) ?? null;
	}

	public deleteProperty(metaDataName: MetadataAccessor.MetaDataName, propertyName: MetadataAccessor.PropertyName): boolean {
		return Reflect.deleteMetadata(metaDataName, this.target, propertyName);
	}

}

namespace MetadataAccessor {

	export type PropertyName = string | symbol;

	export type MetaDataName = string | symbol;

}

export default MetadataAccessor;
