//
// Disposable.ts
//

import Consumer from "../../common/Consumer.ts";
import InvalidOperationException from "../../exception/InvalidOperationException.ts";
import ClassType from "../class/ClassType.ts";
import Action from "../aop/Action.ts";
import AroundAction from "../aop/AroundAction.ts";
import BeforeAdvice from "../aop/BeforeAdvice.ts";
import AroundAdvice from "../aop/AroundAdvice.ts";
import ClassAspects from "../aop/ClassAspects.ts";

function Disposable<T extends Disposable.Target, C extends ClassType<T>>(): Consumer<C> {
	return function (target: C): void {
		const methodNameList: ClassType.MethodName<Disposable.Target>[] = ClassType.getMethodNameList<Disposable.Target>(target);
		const aspects: ClassAspects<Disposable.Target> = new ClassAspects(target);
		const disposeAdvice: AroundAdvice<Disposable.Target> = new AroundAdvice(Disposable.DISPOSE_ACTION());
		const disposeGuardAdvice: BeforeAdvice<Disposable.Target> = new BeforeAdvice(Disposable.DISPOSE_GUARD_ACTION());

		aspects.applyToMethod("dispose", disposeAdvice);

		for (const methodName of methodNameList) {
			if (methodName == "dispose") {
				continue;
			}

			aspects.applyToMethod(methodName, disposeGuardAdvice);
		}
	};
}

namespace Disposable {

	export interface Target {

		[DISPOSED]?: boolean;

		dispose(): void;

	}

	const DISPOSED: unique symbol = Symbol("DISPOSED");

	export const DISPOSE_ACTION: <T extends Target>() => AroundAction<T> = <T extends Target>(): AroundAction<T> => {
		return function (this: T, proceed: (...args: any[]) => any, ...args: any[]): void {
			if (this[DISPOSED] == true) {
				return;
			}

			try {
				proceed(...args);
			} finally {
				this[DISPOSED] = true;
			}
		};
	};

	export const DISPOSE_GUARD_ACTION: <T extends Target>() => Action<T> = <T extends Target>(): Action<T> => {
		return function (this: T, ...args: any[]): void {
			if (this[DISPOSED] == true) {
				throw new InvalidOperationException("Trying to access a disposed object");
			}
		};
	};

	export function isDisposed<T extends Target>(target: T): boolean {
		return target[DISPOSED] == true;
	}

}

export default Disposable;
