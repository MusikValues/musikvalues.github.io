import results from '../data/source-checks.json'
import {sources} from '../lib/source-list'
import {linkKey} from '../lib/source-status'
import type {APIRoute} from 'astro'
export const GET:APIRoute=()=>{
  const keys=new Set(sources.map(s=>linkKey(s.url)))
  return Response.json((results as {url:string}[]).filter(c=>keys.has(c.url)))
}
