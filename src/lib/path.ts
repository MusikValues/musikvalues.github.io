import {reportQuery,type ReportKind} from './feedback.ts'
const base = import.meta.env.BASE_URL.replace(/\/$/,'')
export const path = (route:string = '') => base + '/' + route
export const genrePath = (id:string) => path('genres/' + id + '/')
export const reportPath=(kind:ReportKind,item='',page='')=>path('contact/'+reportQuery(kind,item,page))
