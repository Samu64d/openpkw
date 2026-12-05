//
// SpriteRegistry.ts
//

import Sprite from "../resource/Sprite.ts";
import ResourceRegistry from "./ResourceRegistry.ts";

export default class SpriteRegistry extends ResourceRegistry<Sprite> {

	public static readonly PLAYER_STAND_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_stand_north")
		.withTexture("player_stand")
		.withTextureAtlasing(32, 0, 0);

	public static readonly PLAYER_STAND_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_stand_east")
		.withTexture("player_stand")
		.withTextureAtlasing(32, 1, 1);

	public static readonly PLAYER_STAND_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_stand_south")
		.withTexture("player_stand")
		.withTextureAtlasing(32, 2, 2);

	public static readonly PLAYER_STAND_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_stand_west")
		.withTexture("player_stand")
		.withTextureAtlasing(32, 3, 3);

	public static readonly PLAYER_WALK_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_walk_north")
		.withTexture("player_walk")
		.withTextureAtlasing(32, 0, 2);

	public static readonly PLAYER_WALK_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_walk_east")
		.withTexture("player_walk")
		.withTextureAtlasing(32, 3, 5);

	public static readonly PLAYER_WALK_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_walk_south")
		.withTexture("player_walk")
		.withTextureAtlasing(32, 6, 8);

	public static readonly PLAYER_WALK_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_walk_west")
		.withTexture("player_walk")
		.withTextureAtlasing(32, 9, 11);

	public static registryAll(spriteRegistry: SpriteRegistry): void {
		spriteRegistry.registry(SpriteRegistry.PLAYER_STAND_NORTH);
		spriteRegistry.registry(SpriteRegistry.PLAYER_STAND_EAST);
		spriteRegistry.registry(SpriteRegistry.PLAYER_STAND_SOUTH);
		spriteRegistry.registry(SpriteRegistry.PLAYER_STAND_WEST);
		spriteRegistry.registry(SpriteRegistry.PLAYER_WALK_NORTH);
		spriteRegistry.registry(SpriteRegistry.PLAYER_WALK_EAST);
		spriteRegistry.registry(SpriteRegistry.PLAYER_WALK_SOUTH);
		spriteRegistry.registry(SpriteRegistry.PLAYER_WALK_WEST);
	}

	public constructor() {
		super();
	}

}
