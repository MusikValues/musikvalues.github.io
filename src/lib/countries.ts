import areas from '../data/scene-areas.json' with {type:'json'}
import catalogs from '../data/scene-catalogs.json' with {type:'json'}
import styles from '../data/scene-styles.json' with {type:'json'}
import {countryName,countryRoute} from './visitor.ts'
import {indexEntries} from './genre-index.ts'

const names:Record<string,string[]>={GB:['England','Scotland','Wales','Northern Ireland'],CN:["People's Republic of China"],
  KR:['Republic of Korea'],IE:['Republic of Ireland'],CV:['Cape Verde'],TR:['Turkey'],CZ:['Czech Republic']}
export const countries=Object.entries(areas).map(([code,area])=>{
  const name=countryName(code)
  const regions=new Set([name,name.replaceAll(' & ',' and '),...names[code]??[]])
  const local=indexEntries.filter(row=>row.region?.some(n=>regions.has(n))).map(row=>row.id)
  const ids=[...new Set([...styles[code as keyof typeof styles]??[],...local])]
  const profiles=catalogs[code as keyof typeof catalogs]??[]
  return {code,name,route:countryRoute(code),area,ids,profiles}
}).sort((a,b)=>a.name.localeCompare(b.name,'en'))
