# Type checks

Run from the project root with TypeScript installed:

```sh
npx tsc --project typings
```

These fixtures check the global declarations without runner or Chai types. They live outside `test/` so Node's test runner does not execute compile-only examples.
