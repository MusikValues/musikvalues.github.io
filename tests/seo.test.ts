import {test} from 'node:test'
import assert from 'node:assert/strict'
import {pageMeta,publicSite} from '../src/lib/seo.ts'

const images={
  'genres/':{file:'social/genres.jpg',alt:'Music genres'},
  'genres/techno/':{file:'social/techno.jpg',alt:'Techno'}
}

test('Canonical URLs keep the configured base once and ignore view and campaign parameters',()=>{
  const site=new URL('https://example.org')
  const meta=pageMeta({site,base:'/guide/',pathname:'/guide/genres/techno/?utm_source=radio#listen',images,title:'Techno'})
  assert.equal(meta.canonical,'https://example.org/guide/genres/techno/')
  assert.equal(meta.image,'https://example.org/guide/social/techno.jpg')
  assert.equal(meta.alt,'Techno')
  const [website,page]=JSON.parse(meta.jsonLd!)['@graph']
  assert.equal(website.url,'https://example.org/guide/')
  assert.equal(page.isPartOf['@id'],website['@id'])
  assert.equal(page.url,meta.canonical)
  assert.deepEqual(page.breadcrumb.itemListElement.map((item:{item:string})=>item.item),
    [website.url,website.url+'genres/',meta.canonical])
})

test('The homepage has a public identity and saved resources are excluded from indexing',()=>{
  const home=pageMeta({title:'Home',pathname:'/',images})
  assert.equal(home.canonical,publicSite)
  assert.equal(home.image,publicSite+'social/cover.jpg')
  assert.equal(JSON.parse(home.jsonLd!)['@graph'][0].name,'Musik Values')
  assert.equal(home.indexable,true)
  const saved=pageMeta({title:'Saved',pathname:'/saved/index.html',images})
  assert.equal(saved.indexable,false)
  assert.equal(saved.jsonLd,undefined)
})

test('Style previews inherit section artwork and safely preserve titles and recording credits',()=>{
  const artist='Mélanie & friends'
  const title='A </script> B'
  const meta=pageMeta({title:'Noise music',pathname:'/genres/noise',images,recording:{artist,title}})
  assert.equal(meta.image,publicSite+'social/genres.jpg')
  assert.ok(meta.summary.includes(artist)&&meta.summary.includes(title))
  assert.ok(!meta.jsonLd!.includes('<'))
  assert.equal(JSON.parse(meta.jsonLd!)['@graph'][1].description,meta.summary)
})

test('Romania appears under scenes and each directory has its own description',()=>{
  const meta=pageMeta({title:'Romania',pathname:'/romania/',images})
  assert.equal(JSON.parse(meta.jsonLd!)['@graph'][1].breadcrumb.itemListElement[1].item,publicSite+'scenes/')
  const routes=['genres','listen/underground','listen/repertoire','listen/commercial','latest','communities','research','research/styles','studio','diy','scenes']
  const snippets=routes.map(route=>pageMeta({title:route,pathname:'/'+route+'/',images}).summary)
  assert.equal(new Set(snippets).size,routes.length)
})
