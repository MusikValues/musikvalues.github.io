// Search variants only. Keep the credited spelling in results and shared artist URLs.
export function artistQuery(query:string) {
  return query.replace(/\b(?:robotih|røboith)\b/gi,'roboith')
}
