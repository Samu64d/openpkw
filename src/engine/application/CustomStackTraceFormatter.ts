//
// CustomStackTraceFormatter.ts
//

import Nullable from "../core/common/Nullable.ts";
import StringHelper from "../core/string/StringHelper.ts";

export default class CustomStackTraceFormatter {

	private static readonly NATIVE_CODE_PLACEHOLDER: string = "(native code)";

	private static readonly EVAL_FUNCTION_PLACEHOLDER: string = "(eval)";

	private static readonly ANONYMOUS_FUNCTION_PLACEHOLDER: string = "(anonymous function)";

	private static readonly CONSTRUCTOR_PLACEHOLDER: string = "constructor";

	private static readonly CALL_SITE_INCIPIT: string = "  at";

	private static readonly TYPE_NAME_METHOD_NAME_SEPARATOR: string = "::";

	private static readonly FILE_NAME_LINE_NUMBER_SEPARATOR: string = ":";

	private readonly displayTypeInfo: boolean;
	private readonly displayScriptFileInfo: boolean;
	private readonly hideEvalCallSites: boolean;

	public constructor(displayTypeInfo: boolean = true, displayScriptFileInfo: boolean = true, hideEvalCallSites: boolean = true) {
		this.displayTypeInfo = displayTypeInfo;
		this.displayScriptFileInfo = displayScriptFileInfo;
		this.hideEvalCallSites = hideEvalCallSites;
	}

	public getDisplayTypeInfo(): boolean {
		return this.displayTypeInfo;
	}

	public getDisplayScriptFileInfo(): boolean {
		return this.displayScriptFileInfo;
	}

	public getHideEvalCallSites(): boolean {
		return this.hideEvalCallSites;
	}

	public format(error: Error, callSiteList: NodeJS.CallSite[]): Nullable<string> {
		const formatList: Nullable<string>[] = new Array<Nullable<string>>();

		for (const callSite of callSiteList) {
			if (this.hideEvalCallSites == true && this.isEval(callSite) == true) {
				continue;
			}

			formatList.push(this.formatCallSite(callSite));
		}

		return StringHelper.joinExcludeEmptyOrNull(formatList, "\n");
	}

	private isEval(callSite: NodeJS.CallSite): boolean {
		if (callSite.isEval() == false) {
			return false;
		}

		const methodName: Nullable<string> = StringHelper.emptyToNull(callSite.getMethodName());
		const functionName: Nullable<string> = StringHelper.emptyToNull(callSite.getFunctionName());

		return methodName == null && functionName == "eval";
	}

	private getTypeName(callSite: NodeJS.CallSite): Nullable<string> {
		if (callSite.isToplevel() == true || this.isEval(callSite) == true) {
			return null;
		}

		if (callSite.isConstructor() == true) {
			return StringHelper.emptyToNull(callSite.getFunctionName());
		}

		const thisValue: unknown = callSite.getThis();

		if (typeof thisValue == "function") {
			return StringHelper.emptyToNull(thisValue.name);
		}

		return StringHelper.emptyToNull(callSite.getTypeName());
	}

	private getMethodName(callSite: NodeJS.CallSite): Nullable<string> {
		if (this.isEval(callSite) == true) {
			return CustomStackTraceFormatter.EVAL_FUNCTION_PLACEHOLDER;
		}

		if (callSite.isConstructor() == true) {
			return CustomStackTraceFormatter.CONSTRUCTOR_PLACEHOLDER;
		}

		const methodName: Nullable<string> = StringHelper.emptyToNull(callSite.getMethodName());
		const functionName: Nullable<string> = StringHelper.emptyToNull(callSite.getFunctionName());
		let name: Nullable<string> = methodName ?? functionName;

		if (name == null) {
			if (callSite.isNative() == true) {
				return CustomStackTraceFormatter.NATIVE_CODE_PLACEHOLDER;
			}

			return CustomStackTraceFormatter.ANONYMOUS_FUNCTION_PLACEHOLDER;
		}

		const dotIndex: number = name.lastIndexOf(".");

		if (dotIndex != -1 && methodName == null) {
			name = name.substring(dotIndex + 1);
		}

		return name;
	}

	private getFileName(callSite: NodeJS.CallSite): Nullable<string> {
		if (callSite.isNative() == true) {
			return CustomStackTraceFormatter.NATIVE_CODE_PLACEHOLDER;
		}

		const fileName: Nullable<string> = StringHelper.emptyToNull(callSite.getFileName());
		const scriptNameOrSourceURL: Nullable<string> = StringHelper.emptyToNull(callSite.getScriptNameOrSourceURL());
		let name: Nullable<string> = fileName ?? scriptNameOrSourceURL;

		if (name == null) {
			return null;
		}

		const tripleSlashIndex: number = name.lastIndexOf("///");

		if (tripleSlashIndex != -1) {
			name = name.substring(tripleSlashIndex + 3);
		}

		if (name.endsWith("?") == true) {
			name = name.substring(0, name.length - 1);
		}

		return StringHelper.emptyToNull(name);
	}

	private getLineNumber(callSite: NodeJS.CallSite): Nullable<string> {
		const number: Nullable<number> = callSite.getLineNumber();

		return number != null ? number.toString() : null;
	}

	private formatCallSite(callSite: NodeJS.CallSite): Nullable<string> {
		const formatList: Nullable<string>[] = new Array<Nullable<string>>(CustomStackTraceFormatter.CALL_SITE_INCIPIT);

		if (this.displayTypeInfo == true) {
			const typeName: Nullable<string> = this.getTypeName(callSite);
			const methodName: Nullable<string> = this.getMethodName(callSite);

			formatList.push(StringHelper.joinExcludeEmptyOrNull([typeName, methodName], CustomStackTraceFormatter.TYPE_NAME_METHOD_NAME_SEPARATOR));
		}

		if (this.displayScriptFileInfo == true) {
			const fileName: Nullable<string> = this.getFileName(callSite);
			const lineNumber: Nullable<string> = this.getLineNumber(callSite);

			formatList.push(StringHelper.joinExcludeEmptyOrNull([fileName, lineNumber], CustomStackTraceFormatter.FILE_NAME_LINE_NUMBER_SEPARATOR));
		}

		return StringHelper.joinExcludeEmptyOrNull(formatList, " ");
	}

}
