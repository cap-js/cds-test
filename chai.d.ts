// Declaring global functions and Chai assertion interface for Vitest with Chai integration
declare global {
  function expect(actual: any, message?: string): ChaiAssertion;
  function describe(name: string, fn: () => void): void;
  function it(name: string, fn: () => void | Promise<void>): void;
  function test(name: string, fn: () => void | Promise<void>): void;
  function beforeAll(fn: () => unknown, timeout?: number): void;
  function afterAll(fn: () => unknown, timeout?: number): void;
  function beforeEach(fn: () => unknown, timeout?: number): void;
  function afterEach(fn: () => unknown, timeout?: number): void;
}

interface ChaiAssertion {
  // Language chains
  to: this;
  be: this;
  been: this;
  is: this;
  that: this;
  which: this;
  and: this;
  has: this;
  have: this;
  with: this;
  at: this;
  of: this;
  same: this;
  but: this;
  does: this;
  still: this;
  also: this;

  // Modifiers
  not: this;
  deep: this;
  nested: this;
  own: this;
  ordered: this;
  any: this;
  all: this;

  // Promise assertions (Vitest)
  readonly rejects: AsyncChaiAssertion;
  readonly resolves: AsyncChaiAssertion;

  // Value & Type Assertions
  a(type: string, message?: string): this;
  an(type: string, message?: string): this;
  equal(value: any, message?: string): this;
  eql(value: any, message?: string): this;
  above(value: number, message?: string): this;
  below(value: number, message?: string): this;
  least(value: number, message?: string): this;
  most(value: number, message?: string): this;
  within(start: number, finish: number, message?: string): this;
  instanceof(constructor: any, message?: string): this;
  property(name: string, value?: any, message?: string): this;
  ownProperty(name: string, value?: any, message?: string): this;
  lengthOf(value: number, message?: string): this;
  match(regex: RegExp, message?: string): this;
  string(str: string, message?: string): this;
  keys(...keys: string[] | [string[]] | [object]): this;
  throw(error?: any, errMsgMatcher?: string | RegExp, message?: string): this;
  include(value: any, message?: string): this;
  contain(value: any, message?: string): this;

  // Property Getters (no parentheses needed)
  readonly ok: this;
  readonly true: this;
  readonly false: this;
  readonly null: this;
  readonly undefined: this;
  readonly NaN: this;
  readonly exist: this;
  readonly empty: this;
  readonly arguments: this;
}

interface AsyncChaiAssertion extends ChaiAssertion, PromiseLike<void> {}

export default ChaiAssertion
