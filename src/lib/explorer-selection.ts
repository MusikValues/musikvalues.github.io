import type {ExplorerStyle} from './explorer.ts'

const key=(value:string)=>value.normalize('NFKD').toLowerCase().replace(/[\p{M}\s-]+/gu,'')
export function findStyles(styles:ExplorerStyle[],family:string,query:string){
  const q=key(query)
  return styles.filter(s=>(!family||s.family===family)&&
    (!q||[s.name,s.id,...s.aliases].some(label=>key(label).includes(q))))
}

// Same-family alternatives are deliberately kept separate from catalog links.
export function branches(styles:ExplorerStyle[],root:ExplorerStyle){
  const related=root.related.map(id=>styles.find(s=>s.id===id)).filter(s=>!!s)
  const family=styles.filter(s=>s.family===root.family)
  const index=family.indexOf(root)
  const peers=family.slice(index+1).concat(family.slice(0,index)).filter(s=>!related.includes(s))
  return {related,peers,family}
}
