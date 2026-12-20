//
// ResourceFileType.ts
//

import ImmutableArray from "../../engine/core/common/ImmutableArray.ts";
import ReadonlyRecord from "../../engine/core/common/ReadonlyRecord.ts";

enum ResourceFileType {
	ICON,
	MAP,
	MODEL,
	MUSIC,
	VERTEX_SHADER,
	FRAGMENT_SHADER,
	SPRITE,
	TEXTURE
}

namespace ResourceFileType {

	const VALUES: ImmutableArray<ResourceFileType> = ImmutableArray.OF([
		ResourceFileType.ICON,
		ResourceFileType.MAP,
		ResourceFileType.MODEL,
		ResourceFileType.MUSIC,
		ResourceFileType.VERTEX_SHADER,
		ResourceFileType.FRAGMENT_SHADER,
		ResourceFileType.SPRITE,
		ResourceFileType.TEXTURE
	]);

	const RESOURCE_FILE_TYPE_TO_FOLDER_NAME_MAP: ReadonlyRecord<ResourceFileType, string> = {
		[ResourceFileType.ICON]: "icon",
		[ResourceFileType.MAP]: "map",
		[ResourceFileType.MODEL]: "model",
		[ResourceFileType.MUSIC]: "music",
		[ResourceFileType.VERTEX_SHADER]: "shader",
		[ResourceFileType.FRAGMENT_SHADER]: "shader",
		[ResourceFileType.SPRITE]: "sprite",
		[ResourceFileType.TEXTURE]: "texture"
	};

	const RESOURCE_FILE_TYPE_TO_EXTENSION_NAME_MAP: ReadonlyRecord<ResourceFileType, string> = {
		[ResourceFileType.ICON]: "ico",
		[ResourceFileType.MAP]: "json",
		[ResourceFileType.MODEL]: "obj",
		[ResourceFileType.MUSIC]: "mp3",
		[ResourceFileType.VERTEX_SHADER]: "vert",
		[ResourceFileType.FRAGMENT_SHADER]: "frag",
		[ResourceFileType.SPRITE]: "json",
		[ResourceFileType.TEXTURE]: "png"
	};

	export function getValues(): ImmutableArray<ResourceFileType> {
		return VALUES;
	}

	export function is(value: unknown): value is ResourceFileType {
		return VALUES.includes(value as ResourceFileType) == true;
	}

	export function getFolderName(type: ResourceFileType): string {
		return RESOURCE_FILE_TYPE_TO_FOLDER_NAME_MAP[type];
	}

	export function getExtensionName(type: ResourceFileType): string {
		return RESOURCE_FILE_TYPE_TO_EXTENSION_NAME_MAP[type];
	}

}

export default ResourceFileType;
