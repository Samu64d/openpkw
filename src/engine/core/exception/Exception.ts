//
// Exception.ts
//

import Nullable from "../common/Nullable.ts";
import V8StackTrace from "../../platform/V8/V8StackTrace.ts";
import CustomStackTraceFormatter from "./CustomStackTraceFormatter.ts";

export default class Exception extends Error {

	private static readonly STACK_TRACE_FORMATTER: CustomStackTraceFormatter = new CustomStackTraceFormatter(true, false, true);

	static {
		V8StackTrace.setPrepareFunction((error: Error, callSiteList: NodeJS.CallSite[]) => {
			return Exception.STACK_TRACE_FORMATTER.format(error, callSiteList);
		});
	}

	public static readonly NAME: string = "Exception";

	protected static postponeMessage(message: string, postponeMessage: Nullable<string> = null): string {
		if (postponeMessage != null) {
			message += ": " + postponeMessage;
		}

		return message;
	}

	private static buildFullMessage(message: string, maybeError: Nullable<unknown> = null): string {
		if (maybeError != null && maybeError instanceof Error) {
			return message + ". Caused by: " + maybeError.message;
		}

		return message + ".";
	}

	public constructor(message: string, maybeError: Nullable<unknown> = null) {
		super(Exception.buildFullMessage(message, maybeError));

		V8StackTrace.capture(this, Exception);
		this.name = Exception.NAME;
	}

}
