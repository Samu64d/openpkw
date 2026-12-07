//
// V8StackTrace.ts
//

export default class V8StackTrace {

	public static capture(target: Object, constructorOpt: Function | undefined): void {
		Error.captureStackTrace(target, constructorOpt);
	}

	public static setPrepareFunction(prepareFunction: typeof Error.prepareStackTrace): void {
		Error.prepareStackTrace = prepareFunction;
	}

	private constructor() {
	}

}
