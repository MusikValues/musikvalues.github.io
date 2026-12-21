import type {APIRoute} from 'astro'
import {path} from '../lib/path'

export const GET:APIRoute=()=>Response.json({
  id:path(),
  name:'Musik Values',
  short_name:'Musik Values',
  description:'Explore music genres, local scenes, recordings and independent guides.',
  lang:'en',
  start_url:path(),
  scope:path(),
  display:'standalone',
  background_color:'#111110',
  theme_color:'#111110',
  icons:[192,512].map(size=>({
    src:path('icon-'+size+'.png'),sizes:size+'x'+size,type:'image/png'
  }))
},{headers:{'Content-Type':'application/manifest+json'}})
