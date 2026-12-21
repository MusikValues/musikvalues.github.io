import {freeTools,toolCategories,toolFormats,toolLicenses,toolPlatforms} from '../data/free-tools.ts'
export {freeTools,toolCategories,toolFormats,toolLicenses,toolPlatforms}

type Tool=typeof freeTools[number]
export const toolKeys=['q','category','os','format','license'] as const
export type ToolFilters=Partial<Record<typeof toolKeys[number],string>>

export const searchTerms=(value:string)=>value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
export function toolSearchText(t:Tool){
  return [t.title,t.creator,toolCategories[t.category],toolLicenses[t.license],t.note,t.terms,
    ...Object.keys(t.builds),...new Set(Object.values(t.builds).flat())].join(' ')
}

// Format support is per platform. A macOS AU build cannot satisfy a Windows filter.
export function matchingBuilds(tool:Tool,f:ToolFilters){
  return Object.entries(tool.builds).filter(([os,formats])=>
    (!f.os||os===f.os)&&(!f.format||formats.some(format=>format===f.format)))
}
export function matchesTool(tool:Tool,f:ToolFilters){
  if((f.category&&tool.category!==f.category)||(f.license&&tool.license!==f.license))return false
  if(!matchingBuilds(tool,f).length)return false
  if(!f.q)return true
  const text=searchTerms(toolSearchText(tool))
  return searchTerms(f.q).split(' ').every(token=>text.includes(token))
}

export const toolLibrary=freeTools.map(tool=>({
  id:tool.id,title:tool.title,url:tool.url,
  source:'Free Tools · '+toolCategories[tool.category]+' · '+tool.creator,text:toolSearchText(tool)
}))
