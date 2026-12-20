import test from 'node:test'
import assert from 'node:assert/strict'
import {contactEmail,contactLink,donationProfile} from '../src/lib/support.ts'

test('contact opens one recipient and keeps the topic in the subject',()=>{
  const mail=new URL(contactLink('Rights & attribution'))
  assert.equal(mail.protocol,'mailto:')
  assert.equal(mail.pathname,contactEmail)
  assert.deepEqual([...mail.searchParams],[['subject','Musik Values — Rights & attribution']])
})

test('donations are inactive unless a hosted public profile is configured',()=>{
  assert.equal(donationProfile(),null)
  assert.equal(donationProfile('  '),null)
  for(const [url,label] of [['https://ko-fi.com/mv','Ko-fi'],['https://github.com/sponsors/mv','GitHub Sponsors'],['https://paypal.me/mv','PayPal.Me']]){
    assert.deepEqual(donationProfile(url),{url,label})
  }
  for(const input of ['http://ko-fi.com/mv','https://ko-fi.com.example.com/mv','https://user@ko-fi.com/mv','https://github.com/mv','https://paypal.me/mv/100','https://ko-fi.com/mv?key=private','javascript:void(0)']){
    assert.throws(()=>donationProfile(input))
  }
})
