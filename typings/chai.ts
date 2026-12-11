import type ChaiAssertion from '../chai'

describe('CAP test typings', () => {
  beforeAll(() => {}, 1000)
  afterAll(async () => {})
  beforeEach(() => Promise.resolve(1))
  afterEach(() => {})

  test('supports synchronous Chai assertions', () => {
    const assertion: ChaiAssertion = expect([{ ID: 1 }]).to.be.an('array')
    assertion.to.have.lengthOf(1)
    expect({ status: 403 }).to.have.property('status', 403)
    expect('foo').to.contain('foo')

    // Synchronous assertions must not become thenable.
    // @ts-expect-error
    const promise: PromiseLike<void> = assertion
  })

  it('preserves awaitability through promise assertion chains', async () => {
    const rejection: PromiseLike<void> = expect(Promise.reject({ status: 403 }))
      .rejects.to.have.property('status', 403)
    await rejection

    const resolution: PromiseLike<void> = expect(Promise.resolve([{ ID: 1 }]))
      .resolves.to.be.an('array').and.have.lengthOf(1)
    await resolution

    const empty: PromiseLike<void> = expect(Promise.resolve([])).resolves.to.be.empty
    await empty
  })
})

// Unknown assertion properties and invalid hook arguments remain errors.
// @ts-expect-error
expect(1).to.nonexistent
// @ts-expect-error
expect(Promise.resolve(1)).resolves.to.nonexistent
// @ts-expect-error
beforeAll('not a callback')
// @ts-expect-error
afterEach(() => {}, 'not a timeout')
