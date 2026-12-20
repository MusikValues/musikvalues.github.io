// Optional Cloudflare Pages Function. Static deployments keep the device fallback.
export function onRequestGet({request}:{request:{cf?:{country?:string|null}}}){
  return Response.json({country:request.cf?.country??null},{headers:{'Cache-Control':'private, no-store'}})
}
