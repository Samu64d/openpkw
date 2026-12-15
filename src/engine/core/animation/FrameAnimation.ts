//
// FrameAnimation.ts
//

import TimeProvider from "../time/TimeProvider.ts";
import ArgumentOutOfRangeException from "../exception/ArgumentOutOfRangeException.ts";

class FrameAnimation {

	private frameCount: number;
	private frameTime: number;
	private speed: number;
	private lastUpdateTime: number;
	private state: FrameAnimation.State;
	private elapsedTimeAccum: number;
	private currentFrame: number;

	public constructor(frameCount: number, frameTime: number, autoplay: boolean = true, speed: number = 1.0) {
		ArgumentOutOfRangeException.throwIfLessThan(frameCount, 1, "frameCount");
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(frameTime, 0, "frameTime");
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(speed, 0, "speed");

		this.frameCount = frameCount;
		this.frameTime = frameTime;
		this.speed = speed;
		this.lastUpdateTime = -1;
		this.state = autoplay == true ? FrameAnimation.State.PLAYING : FrameAnimation.State.PAUSED;
		this.elapsedTimeAccum = 0;
		this.currentFrame = 0;
	}

	public getFrameCount(): number {
		return this.frameCount;
	}

	public setFrameCount(frameCount: number): void {
		if (frameCount == this.frameCount) {
			return;
		}

		ArgumentOutOfRangeException.throwIfLessThan(frameCount, 1, "frameCount");

		this.frameCount = frameCount;
		this.reset();
	}

	public getFrameTime(): number {
		return this.frameTime;
	}

	public setFrameTime(frameTime: number): void {
		if (frameTime == this.frameTime) {
			return;
		}

		ArgumentOutOfRangeException.throwIfLessThanOrEqual(frameTime, 0, "frameTime");

		this.frameTime = frameTime;
		this.reset();
	}

	public getSpeed(): number {
		return this.speed;
	}

	public setSpeed(speed: number): void {
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(speed, 0, "speed");

		this.speed = speed;
	}

	public update(time: TimeProvider): void {
		if (this.isPlaying() == false) {
			return;
		}

		const currentTime: number = time.now();
		const lastUpdateTime: number = this.lastUpdateTime;

		this.lastUpdateTime = currentTime;

		if (lastUpdateTime == -1) {
			return;
		}

		const elapsedTime: number = currentTime - lastUpdateTime;

		if (elapsedTime <= 0) {
			return;
		}

		this.elapsedTimeAccum += elapsedTime * this.speed;

		const elapsedFrameCount: number = Math.floor(this.elapsedTimeAccum / this.frameTime);

		if (elapsedFrameCount <= 0) {
			return;
		}

		this.currentFrame = (this.currentFrame + elapsedFrameCount) % this.frameCount;
		this.elapsedTimeAccum -= elapsedFrameCount * this.frameTime;
	}

	public getCurrentFrame(): number {
		return this.currentFrame;
	}

	public isPlaying(): boolean {
		return this.state == FrameAnimation.State.PLAYING;
	}

	public play(): void {
		if (this.isPlaying() == true) {
			return;
		}

		this.lastUpdateTime = -1;
		this.state = FrameAnimation.State.PLAYING;
	}

	public isPaused(): boolean {
		return this.state == FrameAnimation.State.PAUSED;
	}

	public pause(): void {
		if (this.isPaused() == true) {
			return;
		}

		this.lastUpdateTime = -1;
		this.state = FrameAnimation.State.PAUSED;
	}

	public reset(): void {
		this.lastUpdateTime = -1;
		this.elapsedTimeAccum = 0;
		this.currentFrame = 0;
	}

}

namespace FrameAnimation {

	export const enum State {
		PLAYING,
		PAUSED
	}

}

export default FrameAnimation;
