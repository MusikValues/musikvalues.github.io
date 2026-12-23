import test from 'node:test'
import assert from 'node:assert/strict'
import {prepareReport,reportKind,reportPage,reportQuery,supportingLink,type Feedback} from '../src/lib/feedback.ts'
import {contactEmail} from '../src/lib/support.ts'

const base:Feedback={
  kind:'artist',item:'Solis',details:'Please check the credit.',link:'',
  page:'/romania/?scene=tekno&artist=Solis&q=private#recordings'
}
test('artist correction drafts retain the public selection and omit searches or missing links',()=>{
  const report=prepareReport(base)!
  const url=new URL(report.mailto)
  assert.equal(url.protocol,'mailto:')
  assert.equal(url.pathname,contactEmail)
  assert.equal(url.searchParams.get('subject'),report.subject)
  assert.equal(url.searchParams.get('body')?.replaceAll('\r\n','\n'),report.body)
  assert.match(report.body,/https:\/\/musikvalues.github.io\/romania\/\?scene=tekno&artist=Solis/)
  assert.doesNotMatch(report.body,/private|#recordings|Supporting link/)
})
test('new suggestions need only a description and accept public links with query strings',()=>{
  const input={...base,kind:'other' as const,item:'',page:''}
  assert.equal(prepareReport(input)?.body,'Something else\n\nPlease check the credit.')
  assert.equal(prepareReport({...input,details:' \n\t'}),null)
  const link='https://www.youtube.com/watch?v=abc&list=demo#t=12'
  const report=prepareReport({...input,link})!
  assert.ok(new URL(report.mailto).searchParams.get('body')?.endsWith(link))
  assert.equal(supportingLink('  artist.bandcamp.com/track/live  '),'https://artist.bandcamp.com/track/live')
  assert.equal(supportingLink('  '),'')
})
test('supporting links reject malformed links, credentials and non-web schemes',()=>{
  for(const link of ['javascript:alert(1)','mailto:other@example.org','//example.org','https:///example.org',
    'https://u:pw@example.org','https://','just text','file://x.org','localhost','https://example.org/\nhi']){
    assert.equal(supportingLink(link),null,link)
    assert.equal(prepareReport({...base,link}),null)
  }
})
test('referring links preserve diacritics and allow public directory filters only',()=>{
  const query=reportQuery('missing-artist','Mădălina & D.','/music/scenes/ro/?artist=A%26B&genre=folk&search=hidden&token=value')
  const url=new URL('https://example.org/contact/'+query)
  assert.equal(url.hash,'#report')
  assert.equal(url.searchParams.get('item'),'Mădălina & D.')
  assert.equal(url.searchParams.get('page'),'/music/scenes/ro/?genre=folk&artist=A%26B')
  assert.equal(reportPage('/market/?category=venues&country=RO&location=home'),'/market/?country=RO&category=venues')
  for(const page of ['//example.org/','https://other.invalid/','/../admin/','/\\malicious.example/','/bad%0d/'])assert.equal(reportPage(page),'')
  assert.equal(reportKind('__proto__'),'artist')
  assert.equal(reportKind(null),'artist')
})
test('pasted text cannot create extra email headers or change the recipient',()=>{
  const report=prepareReport({...base,item:'A\r\nBcc: other@example.org',details:'Line 1\nLine 2 &cc=x@example.org'})!
  const url=new URL(report.mailto)
  assert.doesNotMatch(report.subject,/[\n\r]/)
  assert.deepEqual([...url.searchParams.keys()],['subject','body'])
  assert.equal(url.pathname,contactEmail)
})
