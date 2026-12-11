// Declaring global functions and Chai assertion interface for Vitest with Chai integration
declare global {
  function expect(actual: any, message?: string): ChaiAssertion;
  function describe(name: string, fn: () => void): void;
  function it(name: string, fn: () => void | Promise<void>): void;
  function test(name: string, fn: () => void | Promise<void>): void;
}

interface ChaiAssertion {
  // Language chains
  to: ChaiAssertion;
  be: ChaiAssertion;
  been: ChaiAssertion;
  is: ChaiAssertion;
  that: ChaiAssertion;
  which: ChaiAssertion;
  and: ChaiAssertion;
  has: ChaiAssertion;
  have: ChaiAssertion;
  with: ChaiAssertion;
  at: ChaiAssertion;
  of: ChaiAssertion;
  same: ChaiAssertion;
  but: ChaiAssertion;
  does: ChaiAssertion;
  still: ChaiAssertion;
  also: ChaiAssertion;

  // Modifiers
  not: ChaiAssertion;
  deep: ChaiAssertion;
  nested: ChaiAssertion;
  own: ChaiAssertion;
  ordered: ChaiAssertion;
  any: ChaiAssertion;
  all: ChaiAssertion;

  // Value & Type Assertions
  a(type: string, message?: string): ChaiAssertion;
  an(type: string, message?: string): ChaiAssertion;
  equal(value: any, message?: string): ChaiAssertion;
  eql(value: any, message?: string): ChaiAssertion;
  above(value: number, message?: string): ChaiAssertion;
  below(value: number, message?: string): ChaiAssertion;
  least(value: number, message?: string): ChaiAssertion;
  most(value: number, message?: string): ChaiAssertion;
  within(start: number, finish: number, message?: string): ChaiAssertion;
  instanceof(constructor: any, message?: string): ChaiAssertion;
  property(name: string, value?: any, message?: string): ChaiAssertion;
  ownProperty(name: string, message?: string): ChaiAssertion;
  lengthOf(value: number, message?: string): ChaiAssertion;
  match(regex: RegExp, message?: string): ChaiAssertion;
  string(str: string, message?: string): ChaiAssertion;
  keys(...keys: string[] | [string[]] | [object]): ChaiAssertion;
  throw(error?: any, errMsgMatcher?: string | RegExp, message?: string): ChaiAssertion;
  include(value: any, message?: string): ChaiAssertion;
  contain(value: any, message?: string): ChaiAssertion;

  // Property Getters (no parentheses needed)
  readonly ok: ChaiAssertion;
  readonly true: ChaiAssertion;
  readonly false: ChaiAssertion;
  readonly null: ChaiAssertion;
  readonly undefined: ChaiAssertion;
  readonly NaN: ChaiAssertion;
  readonly exist: ChaiAssertion;
  readonly empty: ChaiAssertion;
  readonly arguments: ChaiAssertion;
}

export default ChaiAssertion
