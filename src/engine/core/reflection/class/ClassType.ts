//
// ClassType.ts
//

import Nullable from "../../common/Nullable.ts";
import Callable from "../../common/Callable.ts";
import Exception from "../../exception/Exception.ts";

type ClassType<T extends object = object> = ClassType.NoAbstract<T> | ClassType.Abstract<T>;

namespace ClassType {

	export type Abstract<T extends object> = abstract new (...args: any[]) => T;

	export type NoAbstract<T extends object> = new (...args: any[]) => T;

	export type MethodName<T extends object> = {
		[K in keyof T]: T[K] extends Callable ? K : never;
	}[keyof T];

	export type Method<T extends object, K extends MethodName<T>> = T[K] & Callable;

	export function hasMethod<T extends object>(classType: ClassType<T>, methodName: MethodName<T>): boolean {
		return typeof classType.prototype[methodName] == "function";
	}

	export function getMethod<T extends object, K extends MethodName<T>>(classType: ClassType<T>, methodName: K): Method<T, K> {
		const prototype: T = classType.prototype;
		const method: T[K] = prototype[methodName];

		if (typeof method != "function") {
			throw new Exception("Method not found");
		}

		return method as Method<T, K>;
	}

	export function setMethod<T extends object, K extends MethodName<T>>(classType: ClassType<T>, methodName: K, method: Method<T, K>): void {
		classType.prototype[methodName] = method;
	}

	export function getMethodNameList<T extends object>(classType: ClassType<T>): MethodName<T>[] {
		const methodNameSet: Set<MethodName<T>> = new Set<MethodName<T>>();
		let prototype: Nullable<object> = classType.prototype;

		while (prototype != null && prototype != Object.prototype) {
			const propertyNameList: string[] = Object.getOwnPropertyNames(prototype);

			for (const key of propertyNameList) {
				if (key != "constructor") {
					const descriptor: PropertyDescriptor | undefined = Object.getOwnPropertyDescriptor(prototype, key);

					if (descriptor != undefined && typeof descriptor.value == "function") {
						methodNameSet.add(key as MethodName<T>);
					}
				}
			}

			prototype = Object.getPrototypeOf(prototype);
		}

		return Array.from(methodNameSet);
	}

	export function setName<T extends object>(classType: ClassType<T>, name: string): void {
		Object.defineProperty(classType, "name", {
			value: name,
			configurable: true
		});
	}

}

export default ClassType;
