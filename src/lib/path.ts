const base = import.meta.env.BASE_URL.replace(/\/$/,'')
export const path = (route:string = '') => base + '/' + route
export const genrePath = (id:string) => path('genres/' + id + '/')
