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

	public static readonly PLAYER_RUN_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_run_north")
		.withTexture("player_run")
		.withTextureAtlasing(32, 0, 2);

	public static readonly PLAYER_RUN_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_run_east")
		.withTexture("player_run")
		.withTextureAtlasing(32, 3, 5);

	public static readonly PLAYER_RUN_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_run_south")
		.withTexture("player_run")
		.withTextureAtlasing(32, 6, 8);

	public static readonly PLAYER_RUN_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player_run_west")
		.withTexture("player_run")
		.withTextureAtlasing(32, 9, 11);

	public static readonly NPC_0_STAND_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_stand_north")
		.withTexture("npc_0_stand")
		.withTextureAtlasing(32, 0, 0);

	public static readonly NPC_0_STAND_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_stand_east")
		.withTexture("npc_0_stand")
		.withTextureAtlasing(32, 1, 1);

	public static readonly NPC_0_STAND_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_stand_south")
		.withTexture("npc_0_stand")
		.withTextureAtlasing(32, 2, 2);

	public static readonly NPC_0_STAND_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_stand_west")
		.withTexture("npc_0_stand")
		.withTextureAtlasing(32, 3, 3);

	public static readonly NPC_0_WALK_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_walk_north")
		.withTexture("npc_0_walk")
		.withTextureAtlasing(32, 0, 2);

	public static readonly NPC_0_WALK_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_walk_east")
		.withTexture("npc_0_walk")
		.withTextureAtlasing(32, 3, 5);

	public static readonly NPC_0_WALK_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_walk_south")
		.withTexture("npc_0_walk")
		.withTextureAtlasing(32, 6, 8);

	public static readonly NPC_0_WALK_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_0_walk_west")
		.withTexture("npc_0_walk")
		.withTextureAtlasing(32, 9, 11);

	public static readonly NPC_1_STAND_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_stand_north")
		.withTexture("npc_1_stand")
		.withTextureAtlasing(32, 0, 0);

	public static readonly NPC_1_STAND_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_stand_east")
		.withTexture("npc_1_stand")
		.withTextureAtlasing(32, 1, 1);

	public static readonly NPC_1_STAND_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_stand_south")
		.withTexture("npc_1_stand")
		.withTextureAtlasing(32, 2, 2);

	public static readonly NPC_1_STAND_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_stand_west")
		.withTexture("npc_1_stand")
		.withTextureAtlasing(32, 3, 3);

	public static readonly NPC_1_WALK_NORTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_walk_north")
		.withTexture("npc_1_walk")
		.withTextureAtlasing(32, 0, 2);

	public static readonly NPC_1_WALK_EAST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_walk_east")
		.withTexture("npc_1_walk")
		.withTextureAtlasing(32, 3, 5);

	public static readonly NPC_1_WALK_SOUTH: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_walk_south")
		.withTexture("npc_1_walk")
		.withTextureAtlasing(32, 6, 8);

	public static readonly NPC_1_WALK_WEST: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("npc_1_walk_west")
		.withTexture("npc_1_walk")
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
		spriteRegistry.registry(SpriteRegistry.PLAYER_RUN_NORTH);
		spriteRegistry.registry(SpriteRegistry.PLAYER_RUN_EAST);
		spriteRegistry.registry(SpriteRegistry.PLAYER_RUN_SOUTH);
		spriteRegistry.registry(SpriteRegistry.PLAYER_RUN_WEST);
		spriteRegistry.registry(SpriteRegistry.NPC_0_STAND_NORTH);
		spriteRegistry.registry(SpriteRegistry.NPC_0_STAND_EAST);
		spriteRegistry.registry(SpriteRegistry.NPC_0_STAND_SOUTH);
		spriteRegistry.registry(SpriteRegistry.NPC_0_STAND_WEST);
		spriteRegistry.registry(SpriteRegistry.NPC_0_WALK_NORTH);
		spriteRegistry.registry(SpriteRegistry.NPC_0_WALK_EAST);
		spriteRegistry.registry(SpriteRegistry.NPC_0_WALK_SOUTH);
		spriteRegistry.registry(SpriteRegistry.NPC_0_WALK_WEST);
		spriteRegistry.registry(SpriteRegistry.NPC_1_STAND_NORTH);
		spriteRegistry.registry(SpriteRegistry.NPC_1_STAND_EAST);
		spriteRegistry.registry(SpriteRegistry.NPC_1_STAND_SOUTH);
		spriteRegistry.registry(SpriteRegistry.NPC_1_STAND_WEST);
		spriteRegistry.registry(SpriteRegistry.NPC_1_WALK_NORTH);
		spriteRegistry.registry(SpriteRegistry.NPC_1_WALK_EAST);
		spriteRegistry.registry(SpriteRegistry.NPC_1_WALK_SOUTH);
		spriteRegistry.registry(SpriteRegistry.NPC_1_WALK_WEST);
	}

	public constructor() {
		super();
	}

}
