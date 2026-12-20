//
// OBJDecoder.ts
//

import Nullable from "../../common/Nullable.ts";
import StringHelper from "../../string/StringHelper.ts";
import ByteBuffer from "../../io/buffer/ByteBuffer.ts";
import SingleValueDecoder from "../../codec/SingleValueDecoder.ts";
import StringByteDecoder from "../../codec/StringByteDecoder.ts";
import Mesh from "../../resource/Mesh.ts";

/**
 * @todo Full implementation
 **/
export default class OBJDecoder extends SingleValueDecoder<ByteBuffer, Mesh> {

	private static readonly COMMENT_LINE_IDENTIFIER: string = "#";

	private static readonly VERTEX_DEFINITION_LINE_IDENTIFIER: string = "v";

	private static readonly UV_DEFINITION_LINE_IDENTIFIER: string = "vt";

	private static readonly FACE_DEFINITION_LINE_IDENTIFIER: string = "f";

	public constructor(source: ByteBuffer) {
		super(source);
	}

	public override decode(): Mesh {
		const text: string = new StringByteDecoder().decode(this.source);

		const rawLineList: string[] = text.split("\n");
		const rawPositionList: number[][] = [[0, 0, 0]];
		const rawUVList: number[][] = [[0, 0]];
		const webGLVertexList: number[] = [];
		const webGLIndexList: number[] = [];
		const uniqueVertexList: Map<string, number> = new Map<string, number>();
		let nextIndex: number = 0;

		for (const rawLine of rawLineList) {
			const line: Nullable<string> = StringHelper.emptyToNull(rawLine);

			if (line == null) {
				continue;
			}

			if (line.startsWith(OBJDecoder.COMMENT_LINE_IDENTIFIER)) {
				continue;
			}

			const parts: string[] = line.split(/\s+/);
			const identifier: string = parts[0];

			if (identifier == OBJDecoder.VERTEX_DEFINITION_LINE_IDENTIFIER) {
				const x: number = Number(parts[1]);
				const y: number = Number(parts[2]);
				const z: number = Number(parts[3]);

				rawPositionList.push([x, y, z]);
				continue;
			}

			if (identifier == OBJDecoder.UV_DEFINITION_LINE_IDENTIFIER) {
				const u: number = Number(parts[1]);
				const v: number = 1.0 - Number(parts[2]);

				rawUVList.push([u, v]);
				continue;
			}

			if (identifier == OBJDecoder.FACE_DEFINITION_LINE_IDENTIFIER) {
				for (let i: number = 1; i <= parts.length - 3; i++) {
					const triangle: string[] = [parts[1], parts[i + 1], parts[i + 2]];

					for (const vertexHash of triangle) {
						if (uniqueVertexList.has(vertexHash)) {
							webGLIndexList.push(uniqueVertexList.get(vertexHash)!);
							continue;
						}

						const indexList: string[] = vertexHash.split("/");
						const posIdx: number = parseInt(indexList[0], 10);
						const uvIdx: number = indexList.length > 1 && indexList[1] ? parseInt(indexList[1], 10) : 0;
						const pos: number[] = rawPositionList[posIdx] || [0, 0, 0];
						const uv: number[] = rawUVList[uvIdx] || [0, 0];

						webGLVertexList.push(pos[0], pos[1], pos[2], uv[0], uv[1]);
						webGLIndexList.push(nextIndex);
						uniqueVertexList.set(vertexHash, nextIndex);
						nextIndex++;
					}
				}

				continue;
			}
		}

		const vertexList: Float32Array = new Float32Array(webGLVertexList);
		const indexList: Uint32Array = new Uint32Array(webGLIndexList);

		return new Mesh(vertexList, indexList);
	}

}
