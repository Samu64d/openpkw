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

		const indicesList: Uint32Array = new Uint32Array([0, 1, 2, 2, 1, 3]);

		return new Mesh(vertexList, indicesList);
	};

	private readonly vertexList: Float32Array;
	private readonly indicesList: Uint32Array;

	public constructor(vertexList: Float32Array, indicesList: Uint32Array) {
		this.vertexList = vertexList;
		this.indicesList = indicesList;
	}

	public getVertexList(): Float32Array {
		return this.vertexList;
	}

	public getIndiciesList(): Uint32Array {
		return this.indicesList;
	}

}
