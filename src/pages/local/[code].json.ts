import {countries} from '../../lib/countries'
import {regionFor} from '../../lib/regions'
import type {APIRoute} from 'astro'
export const getStaticPaths=()=>countries.map(({code})=>({params:{code}}))
export const GET:APIRoute=({params})=>Response.json(regionFor(params.code!))
