//
// LivingEntity.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";
import Vector3d from "../../engine/core/math/Vector3d.ts";
import Direction2d from "../../engine/core/math/geometry/Direction2d.ts";
import TimeProvider from "../../engine/core/time/TimeProvider.ts";
import AnimationTimingFunction from "../../engine/core/animation/AnimationTimingFunction.ts";
import CubicBezierTimingFunction from "../../engine/core/animation/CubicBezierTimingFunction.ts";
import FrameAnimation from "../../engine/core/animation/FrameAnimation.ts";
import Sprite from "../resource/Sprite.ts";
import SpriteRegistry from "../registry/SpriteRegistry.ts";
import Action from "./action/Action.ts";
import ActionCommand from "./action/ActionCommand.ts";
import ActionCommandQueue from "./action/ActionCommandQueue.ts";
import ActionCommandDispatcher from "./action/ActionCommandDispatcher.ts";
import Entity from "./Entity.ts";

export default class LivingEntity extends Entity {

	private static readonly WALK_STEP_TIME: number = 500;

	private static readonly WALK_ANIMATION_FRAME_TIME: number = 125;

	private static readonly RUN_STEP_TIME: number = 250;

	private static readonly RUN_ANIMATION_FRAME_TIME: number = 100;

	private readonly queuedActions: ActionCommandQueue;
	private readonly actionsDispatcher: ActionCommandDispatcher;
	private readonly spriteList: SpriteRegistry;
	private readonly spriteBaseName: string;
	private readonly spriteAnimation: FrameAnimation;

	public constructor(name: string, spriteList: SpriteRegistry, spriteBaseName: string, initialPosition: Vector3d = Vector3d.ZERO(), initialDirection: Direction2d = Direction2d.SOUTH) {
		super(name, initialPosition, initialDirection);

		this.queuedActions = new ActionCommandQueue();
		this.actionsDispatcher = new ActionCommandDispatcher(this, this.queuedActions);
		this.spriteList = spriteList;
		this.spriteBaseName = spriteBaseName;
		this.spriteAnimation = new FrameAnimation(1, 1);
	}

	public override update(time: TimeProvider): void {
		this.actionsDispatcher.update(time);

		const currentAction: Action = this.getCurrentAction();

		if (currentAction == Action.NONE || currentAction == Action.FACE) {
			this.spriteAnimation.setFrameTime(1);
			this.spriteAnimation.setFrameCount(1);
		} else if (currentAction == Action.WALK) {
			this.spriteAnimation.setFrameTime(LivingEntity.WALK_ANIMATION_FRAME_TIME);
			this.spriteAnimation.setFrameCount(3);
		} else if (currentAction == Action.RUN) {
			this.spriteAnimation.setFrameTime(LivingEntity.RUN_ANIMATION_FRAME_TIME);
			this.spriteAnimation.setFrameCount(3);
		}

		this.spriteAnimation.update(time);
	}

	public getPreviousAction(): Action {
		const command: Nullable<ActionCommand> = this.actionsDispatcher.getPreviousCommand();

		if (command == null) {
			return Action.NONE;
		}

		return command.getAction();
	}

	public getCurrentAction(): Action {
		const command: Nullable<ActionCommand> = this.actionsDispatcher.getCurrentCommand();

		if (command == null) {
			return Action.NONE;
		}

		return command.getAction();
	}

	public guessActionOnNextTick(): Action {
		const queuedActionCount: number = this.queuedActions.getLength();
		const hasPendingNext: boolean = this.actionsDispatcher.hasPendingNext();

		if ((queuedActionCount >= 1 && hasPendingNext == true)) {
			const command: ActionCommand = this.queuedActions.getFirst() as ActionCommand;

			return command.getAction();
		}

		if (hasPendingNext == false) {
			return this.getCurrentAction();
		}

		return Action.NONE;
	}

	public face(direction: Direction2d): void {
		this.enqueueDeferredAction(Action.FACE, direction, 0, 0);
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

	public walk(direction: Direction2d, stepCount: number): void {
		let timingFunction: Nullable<AnimationTimingFunction> = null;

		if (this.getPreviousAction() == Action.NONE || this.getPreviousAction() == Action.FACE) {
			timingFunction = new CubicBezierTimingFunction(-0.35, 0.15, 0.65, 1.0);
		}

		this.enqueueDeferredAction(Action.WALK, direction, stepCount, LivingEntity.WALK_STEP_TIME, timingFunction);
	}

	public stepWalk(direction: Direction2d): void {
		this.walk(direction, 1);
	}

	public stepWalkNorth(): void {
		this.walk(Direction2d.NORTH, 1);
	}

	public stepWalkEast(): void {
		this.walk(Direction2d.EAST, 1);
	}

	public stepWalkSouth(): void {
		this.walk(Direction2d.SOUTH, 1);
	}

	public stepWalkWest(): void {
		this.walk(Direction2d.WEST, 1);
	}

	public run(direction: Direction2d, stepCount: number): void {
		this.enqueueDeferredAction(Action.RUN, direction, stepCount, LivingEntity.RUN_STEP_TIME);
	}

	public stepRun(direction: Direction2d): void {
		this.run(direction, 1);
	}

	public stepRunNorth(): void {
		this.run(Direction2d.NORTH, 1);
	}

	public stepRunEast(): void {
		this.run(Direction2d.EAST, 1);
	}

	public stepRunSouth(): void {
		this.run(Direction2d.SOUTH, 1);
	}

	public stepRunWest(): void {
		this.run(Direction2d.WEST, 1);
	}

	public getSprite(): Sprite {
		const action: Action = this.getCurrentAction();
		const actionName: string = (action == Action.NONE || action == Action.FACE) ? "stand" : Action.toString(action);
		const directionName: string = Direction2d.toString(this.getDirection());
		const spriteName: string = this.spriteBaseName + "_" + actionName + "_" + directionName;

		return this.spriteList.get(spriteName);
	}

	public getSpriteTextureIndex(): number {
		return this.spriteAnimation.getCurrentFrame();
	}

	private enqueueDeferredAction(action: Action, direction: Direction2d, stepCount: number, stepTime: number, timingFunction: Nullable<AnimationTimingFunction> = null): void {
		const command: ActionCommand = new ActionCommand(action, direction, stepCount, stepTime, timingFunction);

		this.queuedActions.push(command);
	}

}
