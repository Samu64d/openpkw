//
// TileMapRegistry.ts
//

import TileMap from "../resource/TileMap.ts";
import ResourceRegistry from "./ResourceRegistry.ts";

export default class TileMapRegistry extends ResourceRegistry<TileMap> {

	public static readonly TILE_MAP_0: TileMap.TileMapBuilder = TileMap.BUILDER()
		.withName("tile_map_0")
		.withMap("map_0");

	public static registerAll(tileMapRegistry: TileMapRegistry): void {
		tileMapRegistry.register(TileMapRegistry.TILE_MAP_0);
	}

	public constructor() {
		super();
	}

}
