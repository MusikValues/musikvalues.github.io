// Paths are relative to the configured site base. Child pages inherit the section card.
export const socialImages:Record<string,{file:string;alt:string}>={}
for(const [id,title,routes] of [
  ['cover','Free music directory',['']],
  ['genres','Music genres',['genres/','explore/']],
  ['scenes','Local scenes',['scenes/','romania/','listen/','map/']],
  ['sound','SoundNews',['soundnews/','research/']],
  ['build','DIY & gear',['diy/','market/','free-tools/']],
  ['studio','Studio',['studio/']],
  ['community','Community',['communities/','contact/','latest/']]
] as const){
  for(const key of routes)socialImages[key]={file:'social/'+id+'.jpg',alt:'Musik Values · '+title}
}
