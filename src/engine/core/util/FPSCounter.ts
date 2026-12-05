//
// FPSCounter.ts
//

import MathHelper from "../math/MathHelper.ts";
import TimeProvider from "../time/TimeProvider.ts";

export default class FPSCounter {

	private static readonly ONE_SECOND: number = 1000;

	private static readonly SMOOTH_AVERAGE_FACTOR: number = 0.8;

	private readonly time: TimeProvider;
	private lastUpdateTime: number;
	private frameCount: number;
	private lastFPSValue: number;
	private averageFPSValue: number;

	public constructor(time: TimeProvider) {
		this.time = time;
		this.lastUpdateTime = time.now();
		this.frameCount = 0;
		this.lastFPSValue = 0;
		this.averageFPSValue = 0;
	}

	public update(): void {
		const now: number = this.time.now();
		const elapsedTime: number = now - this.lastUpdateTime;

		this.frameCount += 1;

		if (elapsedTime >= FPSCounter.ONE_SECOND) {
			this.lastUpdateTime = now;
			this.lastFPSValue = Math.round(this.frameCount * FPSCounter.ONE_SECOND / elapsedTime);

			if (this.averageFPSValue == 0) {
				this.averageFPSValue = this.lastFPSValue;
			} else {
				this.averageFPSValue = MathHelper.smoothAverage(this.lastFPSValue, this.averageFPSValue, FPSCounter.SMOOTH_AVERAGE_FACTOR);
			}

			this.frameCount = 0;
		}
	}

	public getLastValue(): number {
		return this.lastFPSValue;
	}

	public getAverageValue(): number {
		return Math.round(this.averageFPSValue);
	}

	public reset(): void {
		this.lastUpdateTime = this.time.now();
		this.frameCount = 0;
		this.lastFPSValue = 0;
		this.averageFPSValue = 0;
	}

}
