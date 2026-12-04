//
// PropRegistry.ts
//

import Prop from "../resource/Prop.ts";
import ResourceRegistry from "./ResourceRegistry.ts";

export default class PropRegistry extends ResourceRegistry<Prop> {

	public static readonly TREE_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("tree_0")
		.withModel("tree_0")
		.withTexture("tree_0")
		.withProgram("tree");

	public static readonly TREE_1: Prop.PropBuilder = Prop.BUILDER()
		.withName("tree_1")
		.withModel("tree_1")
		.withTexture("tree_1")
		.withProgram("tree");

	public static readonly TREE_2: Prop.PropBuilder = Prop.BUILDER()
		.withName("tree_2")
		.withModel("tree_2")
		.withTexture("tree_2")
		.withProgram("tree");

	public static readonly SIGN_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("sign_0")
		.withModel("sign_0")
		.withTexture("sign_0");

	public static readonly PLANTAR_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("plantar_0")
		.withModel("plantar_0")
		.withTexture("plantar_0");

	public static readonly TRASH_BIN_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("trash_bin_0")
		.withModel("trash_bin_0")
		.withTexture("trash_bin_0");

	public static readonly TABLE_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("table_0")
		.withModel("table_0")
		.withTexture("table_0");

	public static readonly PARASOL_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("parasol_0")
		.withModel("parasol_0")
		.withTexture("parasol_0");

	public static readonly TRACK_HOUSE_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("track_house_0")
		.withModel("track_house_0")
		.withTexture("track_house_0");

	public static readonly HOUSE_0: Prop.PropBuilder = Prop.BUILDER()
		.withName("house_0")
		.withModel("house_0")
		.withTexture("house_0");

	public static readonly HOUSE_1: Prop.PropBuilder = Prop.BUILDER()
		.withName("house_1")
		.withModel("house_1")
		.withTexture("house_1");

	public static readonly HOUSE_2: Prop.PropBuilder = Prop.BUILDER()
		.withName("house_2")
		.withModel("house_2")
		.withTexture("house_2");

	public static readonly HOUSE_3: Prop.PropBuilder = Prop.BUILDER()
		.withName("house_3")
		.withModel("house_3")
		.withTexture("house_3");

	public static readonly HOUSE_4: Prop.PropBuilder = Prop.BUILDER()
		.withName("house_4")
		.withModel("house_4")
		.withTexture("house_4");

	public static registryAll(propRegistry: PropRegistry): void {
		propRegistry.registry(PropRegistry.TREE_0);
		propRegistry.registry(PropRegistry.TREE_1);
		propRegistry.registry(PropRegistry.TREE_2);
		propRegistry.registry(PropRegistry.SIGN_0);
		propRegistry.registry(PropRegistry.PLANTAR_0);
		propRegistry.registry(PropRegistry.TRASH_BIN_0);
		propRegistry.registry(PropRegistry.TABLE_0);
		propRegistry.registry(PropRegistry.PARASOL_0);
		propRegistry.registry(PropRegistry.TRACK_HOUSE_0);
		propRegistry.registry(PropRegistry.HOUSE_0);
		propRegistry.registry(PropRegistry.HOUSE_1);
		propRegistry.registry(PropRegistry.HOUSE_2);
		propRegistry.registry(PropRegistry.HOUSE_3);
		propRegistry.registry(PropRegistry.HOUSE_4);
	}

	public constructor() {
		super();
	}

}
