//
// FrameAnimation.ts
//

import TimeProvider from "../time/TimeProvider.ts";
import ArgumentOutOfRangeException from "../exception/ArgumentOutOfRangeException.ts";

class FrameAnimation {

	private frameCount: number;
	private frameTime: number;
	private state: FrameAnimation.State;
	private currentFrame: number;
	private speed: number;
	private lastCurrentFrameTime: number;

	public constructor(frameCount: number, frameTime: number) {
		ArgumentOutOfRangeException.throwIfLessThan(frameCount, 1, "frameCount");
		ArgumentOutOfRangeException.throwIfLessThan(frameTime, 1, "frameTime");

		this.frameCount = frameCount;
		this.frameTime = frameTime;
		this.state = FrameAnimation.State.PLAYING;
		this.currentFrame = 0;
		this.speed = 1.0;
		this.lastCurrentFrameTime = -1;
	}

	public getFrameCount(): number {
		return this.frameCount;
	}

	public setFrameCount(frameCount: number): void {
		ArgumentOutOfRangeException.throwIfLessThan(frameCount, 1, "frameCount");

		if (frameCount == this.frameCount) {
			return;
		}

		this.frameCount = frameCount;
		this.reset();
	}

	public getFrameTime(): number {
		return this.frameTime;
	}

	public setFrameTime(frameTime: number): void {
		ArgumentOutOfRangeException.throwIfLessThan(frameTime, 1, "frameTime");

		if (frameTime == this.frameTime) {
			return;
		}

		this.frameTime = frameTime;
		this.reset();
	}

	public getCurrentFrame(): number {
		return this.currentFrame;
	}

	public getSpeed(): number {
		return this.speed;
	}

	public setSpeed(speed: number): void {
		ArgumentOutOfRangeException.throwIfLessThanOrEqual(speed, 0, "speed");

		this.speed = speed;
	}

	public isPlaying(): boolean {
		return this.state == FrameAnimation.State.PLAYING;
	}

	public play(): void {
		this.state = FrameAnimation.State.PLAYING;
	}

	public update(time: TimeProvider): void {
		const currentTime: number = time.now();

		if (this.lastCurrentFrameTime == -1) {
			this.lastCurrentFrameTime = currentTime;
		}

		if (this.isPlaying() == false) {
			this.lastCurrentFrameTime = currentTime;
			return;
		}

		const elapsedTime: number = currentTime - this.lastCurrentFrameTime;

		if (elapsedTime < 0) {
			this.lastCurrentFrameTime = currentTime;
			return;
		}

		const elapsedFrameCount: number = Math.floor((elapsedTime * this.speed) / this.frameTime);

		if (elapsedFrameCount > 0) {
			this.currentFrame = (this.currentFrame + elapsedFrameCount) % this.frameCount;
			this.lastCurrentFrameTime += (elapsedFrameCount * this.frameTime) / this.speed;
		}
	}

	public pause(): void {
		this.state = FrameAnimation.State.PAUSED;
	}

	public reset(): void {
		this.currentFrame = 0;
		this.lastCurrentFrameTime = -1;
	}

}

namespace FrameAnimation {

	export const enum State {
		PLAYING,
		PAUSED
	}

}

export default FrameAnimation;
