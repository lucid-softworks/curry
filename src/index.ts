export type Curried2<T1, T2, TResult> = (first: T1) => (second: T2) => TResult;
export type Curried3<T1, T2, T3, TResult> = (
  first: T1,
) => (second: T2) => (third: T3) => TResult;
export type Curried4<T1, T2, T3, T4, TResult> = (
  first: T1,
) => (second: T2) => (third: T3) => (fourth: T4) => TResult;

export function curry<T1, TResult>(
  target: (first: T1) => TResult,
): (first: T1) => TResult;
export function curry<T1, T2, TResult>(
  target: (first: T1, second: T2) => TResult,
): Curried2<T1, T2, TResult>;
export function curry<T1, T2, T3, TResult>(
  target: (first: T1, second: T2, third: T3) => TResult,
): Curried3<T1, T2, T3, TResult>;
export function curry<T1, T2, T3, T4, TResult>(
  target: (first: T1, second: T2, third: T3, fourth: T4) => TResult,
): Curried4<T1, T2, T3, T4, TResult>;
/** Curries a function according to its declared arity. */
export function curry(target: (...arguments_: never[]) => unknown): unknown {
  if (target.length <= 1) {
    return target;
  }

  function collect(collected: readonly unknown[]): (value: unknown) => unknown {
    return (value) => {
      const next = [...collected, value];
      return next.length === target.length
        ? target(...(next as never[]))
        : collect(next);
    };
  }

  return collect([]);
}
