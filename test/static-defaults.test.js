const cds_test = require ('..')

// Static defaults set before cds.test() is called...
cds_test.defaults.auth = { username: 'static' }

describe('static cds.test.defaults', ()=>{

  const { GET, defaults, expect } = cds_test (__dirname+'/app')

  it('should apply defaults set before cds.test() was called', async ()=> {
    expect (defaults.auth) .to.deep.equal ({ username: 'static' })
    const { body } = await GET('/echo-auth')
    expect (body) .to.equal ('Basic ' + btoa('static:'))
  })

})
