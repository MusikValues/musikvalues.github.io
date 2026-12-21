import {test} from 'node:test'
import assert from 'node:assert/strict'
import {publicIP,batch,service,update,mergeChecks} from '../scripts/source-checks.ts'
import {linkKey,status,reportText} from '../src/lib/source-status.ts'

test('a scheduled cache cannot erase committed links or a newer check and its last known success',()=>{
  const a=update(undefined,'https://a.org/',200,'2026-03-24T11:00Z')
  const b=update(undefined,'https://b.org/',301,'2026-03-24T11:30Z')
  const c=update(undefined,'https://c.org/',200,'2026-03-24T11:30Z')
  const restricted=update(undefined,a.url,403,'2026-03-25T12:00Z')
  for(const [first,second] of [[[a,b],[restricted,c]],[[restricted,c],[a,b]]]){
    const merged=mergeChecks(first,second).sort((x,y)=>x.url.localeCompare(y.url))
    assert.deepEqual(merged,[{...restricted,reached:a.checked},b,c])
  }
})

test('link checks limit each service and skip private destinations',()=>{
  for(const s of ['http://example.org','https://user@example.com','https://localhost/','https://example.com:9000','https://[::1]/'])assert.equal(service(s),'')
  for(const s of ['169.254.169.254','127.0.0.1','172.16.0.1','10.0.0.1','192.168.3.2','100.64.10.1','0.0.0.0','::1'])assert.equal(publicIP(s),false)
  assert.ok(publicIP('8.8.8.8'))
  assert.equal(service('https://www.example.co.uk/topics'),'example.co.uk')
  assert.equal(linkKey('https://one.org/#x'),'https://one.org/')
})
test('unseen services first, cooldown for restrictions and preserve last good date',()=>{
  const now=Date.parse('2026-03-26T14:00Z')
  const good=update(undefined,'https://a.org/',200,'2026-02-01T10:00Z')
  const blocked=update(good,good.url,429,'2026-03-25T10:00Z')
  assert.equal(blocked.reached,good.checked)
  const urls=['https://a.org/','https://new.a.org/x','https://b.org/','https://b.org/y','https://c.org/']
  assert.deepEqual(batch(urls,[blocked],12,now),[urls[2],urls[4]])
  assert.deepEqual(batch(urls,[good],3,now,new Set(['b.org'])),[urls[1],urls[4]])
  assert.equal(status(403),'Restricted')
  assert.equal(status(405),'Inconclusive')
  assert.equal(status(301),'Redirect')
  assert.equal(status(410),'Review link')
})
test('correction drafts omit private searches and keep direct links',()=>{
  const body=reportText('Credit','https://example.com/market/?q=private#top',{title:'Title',url:'https://artist.example/track'})
  assert.ok(body.includes('https://artist.example/track'))
  assert.ok(!body.includes('private'))
})
