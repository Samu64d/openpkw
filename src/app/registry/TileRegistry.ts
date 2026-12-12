//
// TileRegistry.ts
//

import Tile from "../resource/Tile.ts";
import ResourceRegistry from "./ResourceRegistry.ts";

export default class TileRegistry extends ResourceRegistry<Tile> {

	public static readonly GRASS: Tile.TileBuilder = Tile.BUILDER()
		.withName("grass")
		.withModel("plain")
		.withTexture("grass")
		.withTextureAtlasing(16);

	public static readonly SHADOW: Tile.TileBuilder = Tile.BUILDER()
		.withName("shadow")
		.withModel("plain_overlay")
		.withTexture("shadow");

	public static readonly GRASS_SPIKE: Tile.TileBuilder = Tile.BUILDER()
		.withName("grass_spike")
		.withModel("plain_overlay")
		.withTexture("grass_spike")
		.withProgram("tree");

	public static readonly WHITE_FLOWERS: Tile.TileBuilder = Tile.BUILDER()
		.withName("white_flowers")
		.withModel("plain_overlay")
		.withTexture("white_flowers")
		.withProgram("tree");

	public static readonly CLIFF_STRAIGHT: Tile.TileBuilder = Tile.BUILDER()
		.withName("cliff_straight")
		.withModel("cliff_straight")
		.withTexture("cliff");

	public static readonly CLIFF_CORNER_INNER: Tile.TileBuilder = Tile.BUILDER()
		.withName("cliff_corner_inner")
		.withModel("cliff_corner_inner")
		.withTexture("cliff");

	public static readonly CLIFF_CORNER_OUTER: Tile.TileBuilder = Tile.BUILDER()
		.withName("cliff_corner_outer")
		.withModel("cliff_corner_outer")
		.withTexture("cliff");

	public static readonly WALL_CLIFF_BASE_STRAIGHT: Tile.TileBuilder = Tile.BUILDER()
		.withName("wall_cliff_base_straight")
		.withModel("wall_cliff_base_straight")
		.withTexture("wall_cliff_base");

	public static readonly WALL_CLIFF_BASE_CORNER_INNER: Tile.TileBuilder = Tile.BUILDER()
		.withName("wall_cliff_base_corner_inner")
		.withModel("wall_cliff_base_corner_inner")
		.withTexture("wall_cliff_base");

	public static readonly WALL_CLIFF_BASE_CORNER_OUTER: Tile.TileBuilder = Tile.BUILDER()
		.withName("wall_cliff_base_corner_outer")
		.withModel("wall_cliff_base_corner_outer")
		.withTexture("wall_cliff_base");

	public static readonly WALL_CLIFF_TOP_STRAIGHT: Tile.TileBuilder = Tile.BUILDER()
		.withName("wall_cliff_top_straight")
		.withModel("wall_cliff_top_straight")
		.withTexture("wall_cliff_top");

	public static readonly WALL_CLIFF_TOP_CORNER_INNER: Tile.TileBuilder = Tile.BUILDER()
		.withName("wall_cliff_top_corner_inner")
		.withModel("wall_cliff_top_corner_inner")
		.withTexture("wall_cliff_top");

	public static readonly WALL_CLIFF_TOP_CORNER_OUTER: Tile.TileBuilder = Tile.BUILDER()
		.withName("wall_cliff_top_corner_outer")
		.withModel("wall_cliff_top_corner_outer")
		.withTexture("wall_cliff_top");

	public static readonly ROAD: Tile.TileBuilder = Tile.BUILDER()
		.withName("road")
		.withModel("plain")
		.withTexture("road");

	public static readonly ROAD_BORDER_STRAIGHT: Tile.TileBuilder = Tile.BUILDER()
		.withName("road_border_straight")
		.withModel("plain")
		.withTexture("road_border_straight")
		.withTextureAtlasing(16);

	public static readonly ROAD_BORDER_CORNER_INNER: Tile.TileBuilder = Tile.BUILDER()
		.withName("road_border_corner_inner")
		.withModel("plain")
		.withTexture("road_border_corner_inner");

	public static readonly ROAD_BORDER_CORNER_OUTER: Tile.TileBuilder = Tile.BUILDER()
		.withName("road_border_corner_outer")
		.withModel("plain")
		.withTexture("road_border_corner_outer");

	public static registerAll(tileRegistry: TileRegistry): void {
		tileRegistry.register(TileRegistry.GRASS);
		tileRegistry.register(TileRegistry.SHADOW);
		tileRegistry.register(TileRegistry.GRASS_SPIKE);
		tileRegistry.register(TileRegistry.WHITE_FLOWERS);
		tileRegistry.register(TileRegistry.CLIFF_STRAIGHT);
		tileRegistry.register(TileRegistry.CLIFF_CORNER_INNER);
		tileRegistry.register(TileRegistry.CLIFF_CORNER_OUTER);
		tileRegistry.register(TileRegistry.WALL_CLIFF_BASE_STRAIGHT);
		tileRegistry.register(TileRegistry.WALL_CLIFF_BASE_CORNER_INNER);
		tileRegistry.register(TileRegistry.WALL_CLIFF_BASE_CORNER_OUTER);
		tileRegistry.register(TileRegistry.WALL_CLIFF_TOP_STRAIGHT);
		tileRegistry.register(TileRegistry.WALL_CLIFF_TOP_CORNER_INNER);
		tileRegistry.register(TileRegistry.WALL_CLIFF_TOP_CORNER_OUTER);
		tileRegistry.register(TileRegistry.ROAD);
		tileRegistry.register(TileRegistry.ROAD_BORDER_STRAIGHT);
		tileRegistry.register(TileRegistry.ROAD_BORDER_CORNER_INNER);
		tileRegistry.register(TileRegistry.ROAD_BORDER_CORNER_OUTER);
	}

	public constructor() {
		super();
	}

}
