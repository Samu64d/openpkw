//
// Mesh.ts
//

import BiFunction from "../common/BiFunction.ts";
import Record from "../reflection/decorators/Record.ts";

@Record()
export default class Mesh {

	public static readonly PLANE: BiFunction<number, number, Mesh> = (width: number, height: number): Mesh => {
		const vertexList: Float32Array = new Float32Array([
			0.0, 0.0, 0.0, 0.0, 1.0,
			width, 0.0, 0.0, 1.0, 1.0,
			0.0, height, 0.0, 0.0, 0.0,
			width, height, 0.0, 1.0, 0.0
		]);
		const indexList: Uint32Array = new Uint32Array([0, 1, 2, 2, 1, 3]);

		return new Mesh(vertexList, indexList);
	};

	private readonly vertexList: Float32Array;
	private readonly indexList: Uint32Array;

	public constructor(vertexList: Float32Array, indexList: Uint32Array) {
		this.vertexList = vertexList;
		this.indexList = indexList;
	}

	public getVertexList(): Float32Array {
		return this.vertexList;
	}

	public getIndexList(): Uint32Array {
		return this.indexList;
	}

}
