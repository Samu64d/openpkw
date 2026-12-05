//
// LivingEntity.ts
//

import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import Direction3d from "../../engine/core/math/geometry/Direction3d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";
import FrameAnimation from "../../engine/core/animation/FrameAnimation.ts";
import Sprite from "../resource/Sprite.ts";
import SpriteRegistry from "../registry/SpriteRegistry.ts";
import Action from "./Action.ts";
import Entity from "./Entity.ts";

export default class LivingEntity extends Entity {

	private static readonly SPRITE_ANIMATION_FRAME_TIME: number = 100;

	private static readonly STEP_TIME: number = 300;

	private readonly spriteList: SpriteRegistry;
	private readonly spriteBaseName: string;
	private readonly spritePosition: Vector3d;
	private spriteAnimation: FrameAnimation;
	private currentAction: Action;
	private readonly currentActionOrigin: Vector3d;
	private readonly currentActionTarget: Vector3d;
	private currentActionDirection: Direction2d;
	private currentActionStartTime: number;

	public constructor(spriteList: SpriteRegistry, spriteBaseName: string) {
		super();

		this.spriteList = spriteList;
		this.spriteBaseName = spriteBaseName;
		this.spritePosition = this.position.clone()
		this.spriteAnimation = new FrameAnimation(1, LivingEntity.SPRITE_ANIMATION_FRAME_TIME);
		this.currentAction = Action.STAND;
		this.currentActionOrigin = this.position.clone();
		this.currentActionTarget = this.currentActionOrigin.clone();
		this.currentActionDirection = Direction2d.SOUTH;
		this.currentActionStartTime = -1;
	}

	public getSprite(): Sprite {
		const actionName: string = Action.toString(this.currentAction);
		const directionName: string = Direction2d.toString(this.currentActionDirection);

		return this.spriteList.get(this.spriteBaseName + "_" + actionName + "_" + directionName);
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

	public update(time: TimeProvider): void {
		if (this.currentAction == Action.STAND) {
			return;
		}

		this.spriteAnimation.update(time);

		if (this.currentActionStartTime == -1) {
			this.currentActionStartTime = time.now();
		}

		const elapsedTime: number = time.now() - this.currentActionStartTime;
		const progressFactor: number = elapsedTime / LivingEntity.STEP_TIME;

		if (progressFactor >= 1.0) {
			this.spritePosition.setWith(this.position);
			this.endAction();
			return;
		}

		this.spritePosition.setWith(this.currentActionOrigin).lerpWith(this.currentActionTarget, progressFactor);
	}

	public move(direction: Direction2d, stepCount: number): void {
		if (this.currentAction != Action.STAND) {
			return;
		}

		this.startAction(direction);
		this.position.setWith(this.currentActionTarget);
	}

	public face(direction: Direction2d): void {
		if (this.currentAction != Action.STAND) {
			return;
		}

		this.direction = direction;
	}

	public faceNorth(): void {
		this.face(Direction2d.NORTH);
	}

	public faceEast(): void {
		this.face(Direction2d.EAST);
	}

	public faceSouth(): void {
		this.face(Direction2d.SOUTH);
	}

	public faceWest(): void {
		this.face(Direction2d.WEST);
	}

	public step(direction: Direction2d): void {
		this.move(direction, 1);
	}

	public stepNorth(): void {
		this.move(Direction2d.NORTH, 1);
	}

	public stepEast(): void {
		this.move(Direction2d.EAST, 1);
	}

	public stepSouth(): void {
		this.move(Direction2d.SOUTH, 1);
	}

	public stepWest(): void {
		this.move(Direction2d.WEST, 1);
	}

	private startAction(direction: Direction2d): void {
		this.currentAction = Action.WALK;
		this.currentActionOrigin.setWith(this.position);
		this.direction = direction;
		this.currentActionDirection = direction;

		const offsetPosition: Vector3d = Direction3d.getVector(Direction2d.get3d(this.currentActionDirection)).negateZ();

		this.currentActionTarget.setWith(this.currentActionOrigin).addWith(offsetPosition);
		this.currentActionStartTime = -1;
		this.spriteAnimation = new FrameAnimation(3, LivingEntity.SPRITE_ANIMATION_FRAME_TIME);
	}

	private endAction(): void {
		this.currentAction = Action.STAND;
		this.currentActionOrigin.setWith(this.position);
		this.currentActionDirection = this.direction;
		this.currentActionTarget.setWith(this.position);
		this.currentActionStartTime = -1;
		this.spriteAnimation = new FrameAnimation(1, LivingEntity.SPRITE_ANIMATION_FRAME_TIME);
	}

}
