//
// CustomStackTraceFormatter.ts
//

import Nullable from "../common/Nullable.ts";

export default class CustomStackTraceFormatter {

	private readonly showFileInfo: boolean;

	public constructor(showFileInfo: boolean = true) {
		this.showFileInfo = showFileInfo;
	}

	public getShowFileInfo(): boolean {
		return this.showFileInfo;
	}

	public format(error: Error, callSiteList: NodeJS.CallSite[]): string {
		let stackTrace: string = "";

		for (const callSite of callSiteList) {
			const typeName: string = callSite.getTypeName() ?? "";
			const methodName: string = callSite.getMethodName() ?? "";
			let stackTraceLine: string = "at: " + typeName + "::" + methodName;

			if (this.showFileInfo == true) {
				const fileName: string = callSite.getFileName() ?? callSite.getScriptNameOrSourceURL() ?? "";
				const lineNumber: Nullable<number> = callSite.getLineNumber();
				const lineNumberString: string = lineNumber != null ? lineNumber.toString() : "";

				stackTraceLine += "(" + fileName + ":" + lineNumberString + ")"
			}

			stackTrace += stackTraceLine + "\n";
		}

		return stackTrace;
	}

}
