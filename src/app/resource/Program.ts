//
// Program.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";
import Supplier from "../../engine/core/common/Supplier.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import InvalidOperationException from "../../engine/core/exception/InvalidOperationException.ts";
import ResourceFile from "./ResourceFile.ts";
import Resource from "./Resource.ts";

@Record()
class Program extends Resource {

	public static readonly BUILDER: Supplier<Program.ProgramBuilder> = (): Program.ProgramBuilder => {
		return new Program.ProgramBuilder();
	};

	private readonly vertexShaderSource: string;
	private readonly fragmentShaderSource: string;

	public constructor(name: string, vertexShaderSource: string, fragmentShaderSource: string) {
		super(name);

		this.vertexShaderSource = vertexShaderSource;
		this.fragmentShaderSource = fragmentShaderSource;
	}

	public getVertexShaderSource(): string {
		return this.vertexShaderSource;
	}

	public getFragmentShaderSource(): string {
		return this.fragmentShaderSource;
	}

}

namespace Program {

	export class ProgramBuilder extends Resource.ResourceBuilder<Program> {

		private vertexShaderName: Nullable<string>;
		private fragmentShaderName: Nullable<string>;

		public constructor() {
			super();

			this.vertexShaderName = null;
			this.fragmentShaderName = null;
		}

		public withVertexShader(vertexShaderName: string): this {
			this.vertexShaderName = vertexShaderName;
			return this;
		}

		public withFragmentShader(withFragmentShader: string): this {
			this.fragmentShaderName = withFragmentShader;
			return this;
		}

		public build(): Program {
			if (this.name == null) {
				throw new InvalidOperationException("Program name was not provided");
			}
			if (this.vertexShaderName == null) {
				throw new InvalidOperationException("Vertex shader name was not provided");
			}
			if (this.fragmentShaderName == null) {
				throw new InvalidOperationException("Fragment shader name was not provided");
			}

			const vertexShaderSource: string = ResourceFile.loadVertexShader(this.vertexShaderName);
			const fragmentShaderSource: string = ResourceFile.loadFragmentShader(this.fragmentShaderName);

			return new Program(this.name, vertexShaderSource, fragmentShaderSource);
		}

	}

}

export default Program;
