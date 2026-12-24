//
// TriFunction.ts
//

export default interface TriFunction<T, U, V, R> {

	(value1: T, value2: U, value3: V): R;

}
