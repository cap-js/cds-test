
class AxiosProvider {

  get defaults() { return this.axios.defaults }

  /** @deprecated Use {@link defaults} instead */
  get axios() {
    const axios = AxiosProvider.client()
    const http = require('node:http')
    return super.axios = axios.create ({
      httpAgent: new http.Agent({ keepAlive: false}), //> https://github.com/nodejs/node/issues/47130
      headers: { 'content-type': 'application/json' },
      baseURL: this.url,
    })
  }

  set url (url) { // fill in baseURL when this.url is filled in subsequently on server start
    if (Object.hasOwn(this,'axios')) this.axios.defaults.baseURL = url
    super.url = url
  }

  options (..._) { return this.axios.options (..._args(_)) .then(_body,_error) }
  head    (..._) { return this.axios.head    (..._args(_)) .then(_body,_error) }
  get     (..._) { return this.axios.get     (..._args(_)) .then(_body,_error) }
  put     (..._) { return this.axios.put     (..._args(_)) .then(_body,_error) }
  post    (..._) { return this.axios.post    (..._args(_)) .then(_body,_error) }
  patch   (..._) { return this.axios.patch   (..._args(_)) .then(_body,_error) }
  delete  (..._) { return this.axios.delete  (..._args(_)) .then(_body,_error) }

  /** @type typeof self.options */ get OPTIONS() { return this.options .bind (this) }
  /** @type typeof self.head    */ get HEAD()    { return this.head    .bind (this) }
  /** @type typeof self.get     */ get GET()     { return this.get     .bind (this) }
  /** @type typeof self.put     */ get PUT()     { return this.put     .bind (this) }
  /** @type typeof self.post    */ get POST()    { return this.post    .bind (this) }
  /** @type typeof self.patch   */ get PATCH()   { return this.patch   .bind (this) }
  /** @type typeof self.delete  */ get DELETE()  { return this.delete  .bind (this) }
  /** @type typeof self.delete  */ get DEL()     { return this.delete  .bind (this) } //> to avoid conflicts with cds.ql.DELETE

}
const self = AxiosProvider.prototype // eslint-disable-line no-unused-vars


const _args = (args) => {
  const first = args[0], last = args.at(-1)
  if (first.raw) {
    if (first.at(-1) === '' && typeof last === 'object')
      return [ String.raw(...args.slice(0,-1)).trim(), last ]
    return [ String.raw(...args) ]
  }
  if (typeof first === 'string') return args
  else throw new Error (`Argument path is expected to be a string but got ${typeof first}`)
}

// Add `body` as an alias for `data`, e.g. to avoid `data.data` with HCQL responses
const _body = (res) => res && Object.defineProperty (res, 'body', {
  get() { return this.data }, configurable: true
})

const _error = (err) => {

  // Node 20 sends AggregationErrors -> REVISIT: is that still the case? Doesn't seem so with Node 22
  if (err.errors) err = err.errors[0]

  // If the server was not started, the URL is invalid
  if ((err.code || err.cause?.code) === 'ERR_INVALID_URL') {
    throw new Error (`It seems that the server was not started. Ensure to call 'cds.test(...)'.`, {cause:err})
  }

  // Reduce AxiosError's cluttered output
  if (err.name === 'AxiosError') Object.defineProperties (err, {
    config: { enumerable:false },
    request: { enumerable:false },
    response: { enumerable:false },
  })

  _body (err.response)

  // Add original error thrown by the service, if exists
  const o = err.response?.data?.error
  if (o?.stack) {
    err.cause = Object.assign (new Error,o)
    delete o.stack
  }
  err.message = `${err.status} - ${(o||err).message}`

  // Reduce stack trace
  Error.captureStackTrace (err, _error)
  throw err
}

const the_real_axios = () => {
  if (process.env.AXIOS !== 'false') try {
    const { devDependencies, dependencies } = require (require('path').join(process.cwd(),'/package.json'))
    if (devDependencies?.axios) return require('axios')
    if (dependencies?.axios) return require('axios')
  } catch {/* ignore */}
}

AxiosProvider.client = () => the_real_axios() || require('./naxios')
module.exports = AxiosProvider
