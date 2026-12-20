import {test} from 'node:test'
import assert from 'node:assert/strict'
import {articleImage} from '../scripts/resource-images.ts'

const page='https://publisher.example/feature/interview/'
test('article previews prefer Open Graph over Twitter and resolve relative images',()=>{
  const head=`
    <meta name="twitter:image" content="https://cdn.example/share.jpg">
    <META content='../covers/album.jpg?x=3&amp;y=4' PROPERTY='og:image'>
    <meta property='og:image' content='/other.png'>
  `
  assert.equal(articleImage(head,page),'https://publisher.example/feature/covers/album.jpg?x=3&y=4')
  assert.equal(articleImage('<link rel="image_src" href="//cdn.example/cover.png">',page),'https://cdn.example/cover.png')
})

test('bad previews never hide a valid fallback or pick up page scripts or body content',()=>{
  for (const candidate of ['','http://cdn.example/cover.jpg','data:text/html,test','https://user:pw@cdn.example/img',
    'https://localhost/a','https://foo.local/a','https://127.0.0.1/a','https://[::1]/a','https://cdn.example/pixel.png']) {
    const markup='<meta property="og:image" content="'+candidate+'">'
    assert.equal(articleImage(markup,page),undefined,candidate)
    assert.equal(articleImage(markup+'<meta name="twitter:image:src" content="/safe.jpg">',page),
      'https://publisher.example/safe.jpg')
  }
  const sample='<meta property="og:image" content="https://cdn.example/example.png">'
  for (const html of ['<!--'+sample+'-->','<script>'+sample+'</script>','<body>'+sample,'</head>'+sample]) {
    assert.equal(articleImage(html,page),undefined)
  }
})
