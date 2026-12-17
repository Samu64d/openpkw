//
// CubicBezierTimingFunction.ts
//

import Supplier from "../common/Supplier.ts";
import MathHelper from "../math/MathHelper.ts";
import AnimationTimingFunction from "./AnimationTimingFunction.ts";

export default class CubicBezierTimingFunction implements AnimationTimingFunction {

	public static readonly EASE: Supplier<CubicBezierTimingFunction> = () => {
		return new CubicBezierTimingFunction(0.25, 0.1, 0.25, 1);
	};

	public static readonly EASE_IN: Supplier<CubicBezierTimingFunction> = () => {
		return new CubicBezierTimingFunction(0.42, 0, 1, 1);
	};

	public static readonly EASE_OUT: Supplier<CubicBezierTimingFunction> = () => {
		return new CubicBezierTimingFunction(0, 0, 0.58, 1);
	};

	public static readonly EASE_IN_OUT: Supplier<CubicBezierTimingFunction> = () => {
		return new CubicBezierTimingFunction(0.42, 0, 0.58, 1);
	};

	private p0: number;
	private p1: number;
	private p2: number;
	private p3: number;

	public constructor(p0: number, p1: number, p2: number, p3: number) {
		this.p0 = p0;
		this.p1 = p1;
		this.p2 = p2;
		this.p3 = p3;
	}

	public getP0(): number {
		return this.p0;
	}

	public setP0(p0: number): void {
		this.p0 = p0;
	}

	public getP1(): number {
		return this.p1;
	}

	public setP1(p1: number): void {
		this.p1 = p1;
	}

	public getP2(): number {
		return this.p2;
	}

	public setP2(p2: number): void {
		this.p2 = p2;
	}

	public getP3(): number {
		return this.p3;
	}

	public setP3(p3: number): void {
		this.p3 = p3;
	}

	public apply(t: number): number {
		const oneMt: number = 1.0 - t;
		const oneMt2: number = oneMt * oneMt;
		const t2: number = t * t;
		const a0: number = oneMt2 * oneMt * this.p0;
		const a1: number = oneMt2 * 3 * t * this.p1;
		const a2: number = oneMt * 3 * t2 * this.p2;
		const a3: number = t2 * t * this.p3;

		return MathHelper.clamp(a0 + a1 + a2 + a3, 0.0, 1.0);
	}

}
