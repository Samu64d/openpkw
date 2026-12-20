//
// LogLevel.ts
//

import ImmutableArray from "../../common/ImmutableArray.ts";
import ReadonlyRecord from "../../common/ReadonlyRecord.ts";

enum LogLevel {
	INFO,
	WARN,
	ERROR,
	CRITICAL
}

namespace LogLevel {

	const VALUES: ImmutableArray<LogLevel> = ImmutableArray.OF([
		LogLevel.INFO,
		LogLevel.WARN,
		LogLevel.ERROR,
		LogLevel.CRITICAL
	]);

	const LOG_LEVEL_TO_STRING_MAP: ReadonlyRecord<LogLevel, string> = {
		[LogLevel.INFO]: "INFO",
		[LogLevel.WARN]: "WARN",
		[LogLevel.ERROR]: "ERROR",
		[LogLevel.CRITICAL]: "CRITICAL"
	};

	export function getValues(): ImmutableArray<LogLevel> {
		return VALUES;
	}

	export function is(value: unknown): value is LogLevel {
		return VALUES.includes(value as LogLevel) == true;
	}

	export function toString(logLevel: LogLevel): string {
		return LOG_LEVEL_TO_STRING_MAP[logLevel];
	}

}

export default LogLevel;
