export const directorySections=[
  ['free-tools','Free Tools','Free music software and open hardware'],
  ['explore','Music Explorer','Explore related genres and recordings'],
  ['map','World Map','Musicians and local scenes around the world'],
  ['collections','Collections','Sound library music history instruments audio engineering education music theory radio labels events opportunities'],
  ['sources','Source checks','Verify links, news feeds and corrections'],
  ['about','About Musik Values','Selection policy, privacy, updates and principles']
].map(([id,title,text])=>({id,title,text,source:'Music directory'}))
