//
// JSONDecoder.ts
//

import ByteBuffer from "../../io/buffer/ByteBuffer.ts";
import SingleValueDecoder from "../../codec/SingleValueDecoder.ts";
import StringByteDecoder from "../../codec/StringByteDecoder.ts";
import CodecException from "../../exception/CodecException.ts";

export default class JSONDecoder extends SingleValueDecoder<ByteBuffer, object> {

	public constructor(source: ByteBuffer) {
		super(source);
	}

	public override decode(): object {
		try {
			const text: string = new StringByteDecoder().decode(this.source);

			return JSON.parse(text);
		} catch (e: unknown) {
			throw new CodecException("Cannot decode json data", e);
		}

	}

}
