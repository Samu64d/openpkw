//
// webpack.config.js
//

import * as Path from "node:path";

/** @type {import("webpack").Configuration} **/
export default [
	{
		entry: "..\\src\\Bootstrap.ts",
		mode: "development",
		module: {
			rules: [
				{
					exclude: /node_modules/,
					include: Path.resolve(import.meta.dirname, "..\\src"),
					loader: "ts-loader",
					options: {
						configFile: Path.resolve(import.meta.dirname, ".\\tsconfig.json"),
						transpileOnly: true
					},
					test: /\.ts$/
				}
			]
		},
		output: {
			filename: "Main.cjs",
			path: Path.resolve(import.meta.dirname, "..\\build\\lib")
		},
		target: "electron-main"
	},
	{
		entry: "..\\src\\Openpkw.ts",
		mode: "development",
		module: {
			rules: [
				{
					exclude: /node_modules/,
					include: Path.resolve(import.meta.dirname, "..\\src"),
					loader: "ts-loader",
					options: {
						configFile: Path.resolve(import.meta.dirname, ".\\tsconfig.json"),
						transpileOnly: true
					},
					test: /\.ts$/
				}
			]
		},
		output: {
			filename: "Renderer.js",
			path: Path.resolve(import.meta.dirname, "..\\build\\lib")
		},
		target: "electron-renderer"
	}
];
