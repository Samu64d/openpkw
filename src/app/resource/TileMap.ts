//
// TileMap.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";
import Supplier from "../../engine/core/common/Supplier.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import InvalidOperationException from "../../engine/core/exception/InvalidOperationException.ts";
import ResourceFile from "./ResourceFile.ts";
import MapDefinition from "./MapDefinition.ts";
import Resource from "./Resource.ts";

@Record()
class TileMap extends Resource {

	public static readonly BUILDER: Supplier<TileMap.TileMapBuilder> = (): TileMap.TileMapBuilder => {
		return new TileMap.TileMapBuilder();
	};

	private readonly map: MapDefinition;

	public constructor(name: string, map: MapDefinition) {
		super(name);

		this.map = map;
	}

	public getMap(): MapDefinition {
		return this.map;
	}

}

namespace TileMap {

	export class TileMapBuilder extends Resource.ResourceBuilder<TileMap> {

		private mapName: Nullable<string>;

		public constructor() {
			super();

			this.mapName = null;
		}

		public withMap(mapName: string): this {
			this.mapName = mapName;
			return this;
		}

		public build(): TileMap {
			if (this.name == null) {
				throw new InvalidOperationException("Tile map name was not provided");
			}
			if (this.mapName == null) {
				throw new InvalidOperationException("Map name was not provided");
			}

			const map: MapDefinition = ResourceFile.loadMap(this.mapName);

			return new TileMap(this.name, map);
		}

	}

}

export default TileMap;
