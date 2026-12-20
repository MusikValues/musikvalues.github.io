export const contactEmail = 'teobarbu26@gmail.com'

export function contactLink(subject?:string) {
  return 'mailto:' + contactEmail + (subject ? '?subject=' + encodeURIComponent('Musik Values — ' + subject) : '')
}

// A public profile only. Payment and identity details stay with the provider.
export function donationProfile(value?:string) {
  const input = value?.trim()
  if (!input) return null
  const url = new URL(input)
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.search || url.hash)
    throw Error('Use a public HTTPS donation profile with no credentials, query or fragment.')
  const profiles = [
    {host:'ko-fi.com', pattern:/^\/[\w-]+\/?$/, label:'Ko-fi'},
    {host:'github.com', pattern:/^\/sponsors\/[\w-]+\/?$/, label:'GitHub Sponsors'},
    {host:'paypal.me', pattern:/^\/[a-zA-Z0-9]+\/?$/, label:'PayPal.Me'}
  ]
  const profile = profiles.find(p=>p.host===url.hostname && p.pattern.test(url.pathname))
  if (!profile) throw Error('Expected a Ko-fi, GitHub Sponsors or PayPal.Me profile.')
  return {url:url.href, label:profile.label}
}
