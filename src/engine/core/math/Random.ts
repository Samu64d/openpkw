//
// Random.ts
//

export default class Random {

	public static int(min: number, max: number): number {
		return Math.floor(Random.float(min, max));
	}

	public static float(min: number, max: number): number {
		return Math.random() * (max - min) + min;
	}

	private constructor() {
	}

}
