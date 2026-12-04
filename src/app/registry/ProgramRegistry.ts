//
// ProgramRegistry.ts
//

import Program from "../resource/Program.ts";
import ResourceRegistry from "./ResourceRegistry.ts";

export default class ProgramRegistry extends ResourceRegistry<Program> {

	public static readonly TERRAIN: Program.ProgramBuilder = Program.BUILDER()
		.withName("terrain")
		.withVertexShader("terrain")
		.withFragmentShader("terrain");

	public static readonly TREE: Program.ProgramBuilder = Program.BUILDER()
		.withName("tree")
		.withVertexShader("tree")
		.withFragmentShader("tree");

	public static readonly SPRITE: Program.ProgramBuilder = Program.BUILDER()
		.withName("sprite")
		.withVertexShader("sprite")
		.withFragmentShader("sprite");

	public static registryAll(programRegistry: ProgramRegistry): void {
		programRegistry.registry(ProgramRegistry.TERRAIN);
		programRegistry.registry(ProgramRegistry.TREE);
		programRegistry.registry(ProgramRegistry.SPRITE);
	}

	public constructor() {
		super();
	}

}
