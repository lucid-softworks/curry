# @lucid-softworks/curry

Curry declared two-, three-, or four-argument functions into precisely typed
unary calls. Unary functions are returned unchanged.

```ts
import { curry } from "@lucid-softworks/curry";

const add = curry((left: number, right: number) => left + right);
add(1)(2); // 3
```

The runtime uses `Function.length`, so default and rest parameters are outside
this package's fixed-arity contract.
