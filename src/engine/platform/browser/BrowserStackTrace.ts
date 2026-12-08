//
// BrowserStackTrace.ts
//

export default class BrowserStackTrace {

	public static capture(target: Object, constructorOpt: Function | undefined): void {
		Error.captureStackTrace(target, constructorOpt);
	}

	public static setPrepareFunction(prepareFunction: typeof Error.prepareStackTrace): void {
		Error.prepareStackTrace = prepareFunction;
	}

	private constructor() {
	}

}
