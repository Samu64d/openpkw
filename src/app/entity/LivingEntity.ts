//
// Player.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";
import IndexedImageListAnimation from "../../engine/core/animation/IndexedImageListAnimation.ts";
import Sprite from "../resource/Sprite.ts";
import Action from "./Action.ts";
import Entity from "./Entity.ts";

export default class LivingEntity extends Entity {

	private readonly sprite: Sprite;
	private readonly spritePosition: Vector3d;
	private readonly spriteAnimation: IndexedImageListAnimation;
	private currentAction: Action;

	public constructor(sprite: Sprite) {
		super();

		this.sprite = sprite;
		this.spritePosition = new Vector3d();
		this.spriteAnimation = new IndexedImageListAnimation(sprite.getTextureList(), 100);
		this.currentAction = Action.STAND;
	}

	public getSprite(): Sprite {
		return this.sprite;
	}

	public getSpritePosition(): Vector3d {
		return this.spritePosition;
	}

	public getSpriteTextureIndex(): number {
		return this.spriteAnimation.getCurrentFrame();
	}

	public getCurrentAction(): Action {
		return this.currentAction;
	}

	public setCurrentAction(action: Action): void {
		this.currentAction = action;
	}

	public update(time: TimeProvider) {
		this.spriteAnimation.update(time);

		if (this.currentAction == Action.STAND) {

		} else if (this.currentAction == Action.WALK) {

		}
	}

}
