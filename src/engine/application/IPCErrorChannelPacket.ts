//
// IPCErrorChannelPacket.ts
//

import Nullable from "../core/common/Nullable.ts";
import Function from "../core/common/Function.ts";

interface IPCErrorChannelPacket {
	errorName: string;
	errorMessage: string;
	stackTrace: Nullable<string>;
}

namespace IPCErrorChannelPacket {

	export const FROM_ERROR: Function<unknown, IPCErrorChannelPacket> = (e: unknown): IPCErrorChannelPacket => {
		if (e instanceof Error) {
			return {
				errorName: e.name,
				errorMessage: e.message,
				stackTrace: e.stack ?? null
			};
		}

		return {
			errorName: "Unknown",
			errorMessage: "Unknown error",
			stackTrace: null
		};
	};

}

export default IPCErrorChannelPacket;
