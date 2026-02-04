# JavaScript Object Methods Cheat Sheet

Key object methods in modern JavaScript (ES6+).  
Each entry: **syntax**, **return value**, **mutates original?**, **deep copy?**, **purpose/when to use**, and **example**.

## 1. Creation & Copying (New Objects)

| Method                | Returns              | Mutates? | Deep Copy? | Purpose / When to Use                                      | Common Example                                      |
|-----------------------|----------------------|----------|------------|------------------------------------------------------------|-----------------------------------------------------|
| `assign(target, ...sources)` | target object     | Yes (target) | No (shallow) | Merge objects or shallow clone. Use for configs/state updates without deep nesting. | `Object.assign({}, obj1, obj2)`                     |
| `create(proto, props?)` | new object         | No       | No         | Create with specific prototype. Use for inheritance or null-proto objects. | `Object.create(proto)`                              |
| `fromEntries(entries)` | new object         | No       | No (shallow) | Convert key-value pairs (array/Map) to object. Use after `entries()` or query strings. | `Object.fromEntries([['a',1]])`                     |

## 2. Iteration & Access (Non-mutating)

| Method                          | Returns                        | Mutates? | Deep Copy? | Purpose / When to Use                                      | Common Example                                      |
|---------------------------------|--------------------------------|----------|------------|------------------------------------------------------------|-----------------------------------------------------|
| `entries(obj)`                  | [[key, value], ...] array      | No       | No (shallow refs) | Iterate keys & values. Use for mapping/serializing.        | `Object.entries(obj); for (const [k, v] of Object.entries(obj)){// some code}`                               |
| `keys(obj)`                     | [key, ...] array               | No       | N/A        | List keys. Use for iteration/checking existence.           | `Object.keys(obj)`                                  |
| `values(obj)`                   | [value, ...] array             | No       | No (shallow refs) | Extract values. Use for summing/filtering without keys.    | `Object.values(obj)`                                |
| `getOwnPropertyNames(obj)`      | [key, ...] array (all)         | No       | N/A        | All keys (incl. non-enum). Use for full property lists.    | `Object.getOwnPropertyNames(obj)`                   |
| `getOwnPropertySymbols(obj)`    | [Symbol, ...] array            | No       | N/A        | Symbol keys. Use for private props/meta-programming.       | `Object.getOwnPropertySymbols(obj)`                 |
| `hasOwn(obj, prop)`             | boolean                        | No       | N/A        | Check own property (not inherited). Safer than `in`.       | `Object.hasOwn(obj, 'key')`                         |

## 3. Property Management (Mutating/Inspecting)

| Method                          | Returns                        | Mutates? | Deep Copy? | Purpose / When to Use                                      | Common Example                                      |
|---------------------------------|--------------------------------|----------|------------|------------------------------------------------------------|-----------------------------------------------------|
| `defineProperty(obj, prop, desc)` | obj                          | Yes      | N/A        | Define/modify property with attributes (writable, etc.). Use for read-only props. | `Object.defineProperty(obj, 'key', {value:1})`      |
| `defineProperties(obj, props)`  | obj                            | Yes      | N/A        | Define multiple props. Use for class-like setups.          | `Object.defineProperties(obj, {a:{value:1}})`       |
| `getOwnPropertyDescriptor(obj, prop)` | descriptor or undefined  | No       | N/A        | Inspect property attrs. Use for debugging/meta.            | `Object.getOwnPropertyDescriptor(obj, 'key')`       |
| `getOwnPropertyDescriptors(obj)`| {prop: desc, ...}              | No       | N/A        | All descriptors. Use for cloning with metadata.            | `Object.getOwnPropertyDescriptors(obj)`             |

## 4. Immutability & Extensibility (Control Changes)

| Method                    | Returns         | Mutates? | Deep Copy? | Purpose / When to Use                                      | Common Example                                      |
|---------------------------|-----------------|----------|------------|------------------------------------------------------------|-----------------------------------------------------|
| `freeze(obj)`             | obj             | Yes (freezes) | No       | Make immutable (shallow). Use for constants/configs.       | `Object.freeze(obj)`                                |
| `isFrozen(obj)`           | boolean         | No       | N/A        | Check if frozen. Use before operations.                    | `Object.isFrozen(obj)`                              |
| `seal(obj)`               | obj             | Yes (seals) | No       | Lock structure, allow value changes. Use for data objects. | `Object.seal(obj)`                                  |
| `isSealed(obj)`           | boolean         | No       | N/A        | Check if sealed.                                           | `Object.isSealed(obj)`                              |
| `preventExtensions(obj)`  | obj             | Yes      | No       | Prevent adding props. Use for dynamic restrictions.        | `Object.preventExtensions(obj)`                     |
| `isExtensible(obj)`       | boolean         | No       | N/A        | Check if extendable.                                       | `Object.isExtensible(obj)`                          |

## 5. Prototype & Comparison

| Method                  | Returns              | Mutates? | Deep Copy? | Purpose / When to Use                                      | Common Example                                      |
|-------------------------|----------------------|----------|------------|------------------------------------------------------------|-----------------------------------------------------|
| `getPrototypeOf(obj)`   | proto or null        | No       | N/A        | Inspect prototype chain. Use for inheritance debugging.    | `Object.getPrototypeOf(obj)`                        |
| `setPrototypeOf(obj, proto)` | obj             | Yes      | No         | Change prototype (performance hit). Use sparingly; prefer classes. | `Object.setPrototypeOf(obj, proto)`                 |
| `is(value1, value2)`    | boolean              | No       | N/A        | Strict equality (handles NaN, -0/+0). Use for edge cases.  | `Object.is(NaN, NaN)` // true                      |

## Quick Tips

- **Deep Copies**: None here! Use `structuredClone()` (ES2022+) or JSON.parse/stringify (simple cases, loses functions/Symbols). Libraries like Lodash for complex.
- **Shallow Clones**: Prefer spread `{ ...obj }` over `assign({}, obj)`.
- **Immutability**: Chain with `freeze` for constants. Avoid mutating in functional code.
- **Performance**: Avoid `setPrototypeOf`; use classes/ES modules.
- **Common Patterns**: `entries` + `fromEntries` for transformations; `hasOwn` over `hasOwnProperty`.
- **When Deep Copy Needed**: For