import type {APIRoute} from 'astro'
import {GET as library} from '../library.json.ts'
import {makeSearch} from '../../lib/universal-data'
import {path} from '../../lib/path'

export async function getStaticPaths(){
  const response=await library({} as Parameters<APIRoute>[0])
  const {manifest,shards}=makeSearch(await response.json(),path())
  return [
    {params:{file:'catalog'},props:{data:manifest}},
    ...Array.from(shards,([file,entries])=>({params:{file},props:{data:[...entries]}}))
  ]
}
export const GET:APIRoute=({props})=>Response.json(props.data)
