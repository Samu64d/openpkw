//
// MovementController.ts
//

import Supplier from "../../engine/core/common/Supplier.ts";
import KeyboardDriver from "../../engine/core/interop/KeyboardDriver.ts";
import Record from "../../engine/core/reflection/decorators/Record.ts";
import Entity from "./Entity.ts";

class MovementController {

	private readonly keyboard: KeyboardDriver;
	private readonly target: Entity;
	private readonly configuration: MovementController.Configuration;

	public constructor(keyboard: KeyboardDriver, target: Entity, configuration: MovementController.Configuration) {
		this.keyboard = keyboard;
		this.target = target;
		this.configuration = configuration;
	}

	private update(time: number) {
		if (this.keyboard.isKeyPressed(this.configuration.getUpKey()) == true) {
			
		}

	}

}

namespace MovementController {

	@Record()
	export class Configuration {

		public static readonly NUMPAD: Supplier<Configuration> = (): Configuration => {
			return new Configuration("ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft");
		};

		public static readonly WASD: Supplier<Configuration> = (): Configuration => {
			return new Configuration("keyW", "keyD", "keyS", "keyA");
		};

		private readonly upKey: string;
		private readonly rightKey: string;
		private readonly downKey: string;
		private readonly leftKey: string;

		public constructor(upKey: string, rightKey: string, downKey: string, leftKey: string) {
			this.upKey = upKey;
			this.rightKey = rightKey;
			this.downKey = downKey;
			this.leftKey = leftKey;
		}

		public getUpKey(): string {
			return this.upKey;
		}

		public getRightKey(): string {
			return this.rightKey;
		}

		public getDownKey(): string {
			return this.downKey;
		}

		public getLeftKey(): string {
			return this.leftKey;
		}

	}


}

export default MovementController;
