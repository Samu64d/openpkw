//
// SpriteRegistry.ts
//

import Sprite from "../resource/Sprite.ts";
import ResourceRegistry from "./ResourceRegistry.ts";

export default class SpriteRegistry extends ResourceRegistry<Sprite> {

	public static readonly PLAYER: Sprite.SpriteBuilder = Sprite.BUILDER()
		.withName("player")
		.withTexture("player_walk");

	public static registryAll(spriteRegistry: SpriteRegistry): void {
		spriteRegistry.registry(SpriteRegistry.PLAYER);
	}

	public constructor() {
		super();
	}

}
