//
// ResourceFile.ts
//

import Nullable from "../../engine/core/common/Nullable.ts";
import ByteBuffer from "../../engine/core/io/buffer/ByteBuffer.ts";
import OpenMode from "../../engine/core/io/file/OpenMode.ts";
import File from "../../engine/core/io/file/File.ts";
import FileHandler from "../../engine/core/io/file/FileHandler.ts";
import StringByteDecoder from "../../engine/core/codec/StringByteDecoder.ts";
import JSONDecoder from "../../engine/core/format/json/JSONDecoder.ts";
import PNGDecoder from "../../engine/core/format/png/PNGDecoder.ts";
import OBJDecoder from "../../engine/core/format/obj/OBJDecoder.ts";
import Image from "../../engine/core/resource/Image.ts";
import Mesh from "../../engine/core/resource/Mesh.ts";
import Exception from "../../engine/core/exception/Exception.ts";
import ResourceFileType from "./ResourceFileType.ts";
import MapDefinition from "./MapDefinition.ts";

export default class ResourceFile {

	public static readonly ROOT_FOLDER_NAME: string = "resources";

	public static getPath(type: ResourceFileType, name: string, groupName: Nullable<string> = null): string {
		const rootFolderName: string = ResourceFile.ROOT_FOLDER_NAME;
		const typeFolderName: string = ResourceFileType.getFolderName(type);
		const groupFolderName: Nullable<string> = groupName;
		const fileName: string = name + "." + ResourceFileType.getExtensionName(type);

		if (groupFolderName != null) {
			return "./" + rootFolderName + "/" + typeFolderName + "/" + groupFolderName + "/" + fileName;
		}

		return "./" + rootFolderName + "/" + typeFolderName + "/" + fileName;
	}

	public static loadTexture(textureName: string, groupName: string): Image {
		const byteBuffer: ByteBuffer = ResourceFile.loadRaw(ResourceFileType.TEXTURE, textureName, groupName);

		try {
			return new PNGDecoder(byteBuffer).decode();
		} catch (e: unknown) {
			throw new Exception("Cannot load texture from file", e);
		} finally {
			byteBuffer.dispose();
		}
	}

	public static loadModel(modelName: string, groupName: string): Mesh {
		const byteBuffer: ByteBuffer = ResourceFile.loadRaw(ResourceFileType.MODEL, modelName, groupName);

		try {
			return new OBJDecoder(byteBuffer).decode();
		} catch (e: unknown) {
			throw new Exception("Cannot load model from file", e);
		} finally {
			byteBuffer.dispose();
		}
	}

	public static loadVertexShader(vertexShaderName: string): string {
		const byteBuffer: ByteBuffer = ResourceFile.loadRaw(ResourceFileType.VERTEX_SHADER, vertexShaderName);

		try {
			return new StringByteDecoder().decode(byteBuffer);
		} catch (e: unknown) {
			throw new Exception("Cannot load vertex shader from file", e);
		} finally {
			byteBuffer.dispose();
		}
	}

	public static loadFragmentShader(fragmentShaderName: string): string {
		const byteBuffer: ByteBuffer = ResourceFile.loadRaw(ResourceFileType.FRAGMENT_SHADER, fragmentShaderName);

		try {
			return new StringByteDecoder().decode(byteBuffer);
		} catch (e: unknown) {
			throw new Exception("Cannot load fragment shader from file", e);
		} finally {
			byteBuffer.dispose();
		}
	}

	public static loadMap(mapName: string): MapDefinition {
		const byteBuffer: ByteBuffer = ResourceFile.loadRaw(ResourceFileType.MAP, mapName);

		try {
			return new JSONDecoder(byteBuffer).decode() as MapDefinition;
		} catch (e: unknown) {
			throw new Exception("Cannot load map from file", e);
		} finally {
			byteBuffer.dispose();
		}
	}

	private static loadRaw(type: ResourceFileType, name: string, groupName: Nullable<string> = null): ByteBuffer {
		const filePath: string = ResourceFile.getPath(type, name, groupName);
		const fileHandler: FileHandler = File.open(filePath, OpenMode.READ);

		try {
			return fileHandler.read(fileHandler.getSize());
		} catch (e: unknown) {
			throw new Exception("Cannot read file", e);
		} finally {
			fileHandler.dispose();
		}
	}

	private constructor() {
	}

}
