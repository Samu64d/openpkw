//
// ConstructorAfterReturningAdvice.ts
//

import ClassType from "../class/ClassType.ts";
import ConstructorAction from "./ConstructorAction.ts";
import ConstructorAdvice from "./ConstructorAdvice.ts";

class ConstructorAfterReturningAdvice<T extends ClassType<object>> extends ConstructorAdvice<T> {

	public constructor(action: ConstructorAction<InstanceType<T>>) {
		super(action);
	}

	public override wrap(classType: T): T {
		const action: ConstructorAction<InstanceType<T>> = this.action;
		const wrappedClassType: T = class extends classType {

			public constructor(...args: any[]) {
				super(...args);

				if (Object.is(new.target, wrappedClassType) == true) {
					action.call(this as InstanceType<T>);
				}
			}

		} as T;

		ClassType.setName(wrappedClassType, classType.name);
		return wrappedClassType;
	}

}

export default ConstructorAfterReturningAdvice;
