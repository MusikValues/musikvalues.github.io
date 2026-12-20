// Original artwork drawn from geometric primitives without any input images.
export function drawArtwork(scene: string, tint?: string) {
  const canvas = document.querySelector<HTMLCanvasElement>('#art')!
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  const ink = '#111110', paper = '#f3e5c7', red = '#ff4528', teal = '#55e0c3'
  let seed = 2785
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const tau = Math.PI * 2
  g.setTransform(2, 0, 0, 2, 0, 0)
  g.clearRect(0, 0, 720, 400)
  function paint(fill: string | null = null, stroke: string | null = null, weight = 1) {
    if (fill) {g.fillStyle = fill; g.fill()}
    if (stroke) {g.lineWidth = weight; g.strokeStyle = stroke; g.stroke()}
  }
  function shape(pts: number[], fill: string | null = null, stroke: string | null = null, weight = 1) {
    g.beginPath()
    for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i], pts[i+1])
    if (fill) g.closePath()
    paint(fill, stroke, weight)
  }
  function box(x: number, y: number, w: number, h: number, fill: string | null = null, stroke: string | null = null, weight = 1) {
    g.beginPath(); g.rect(x, y, w, h); paint(fill, stroke, weight)
  }
  function ring(x: number, y: number, r: number, fill: string | null = null, stroke: string | null = null, weight = 1) {
    g.beginPath(); g.arc(x, y, r, 0, tau); paint(fill, stroke, weight)
  }
  function splatter(x: number, y: number, w: number, h: number, n: number, color: string) {
    for (let i=0; i<n; i++) {
      const t = rand()*tau, p = rand()**1.8
      ring(x + w * Math.cos(t)*p, y + h * Math.sin(t)*p, .2 + rand()**6 * 2.2, color)
    }
  }
  const speakers = scene === 'soundsystem'
  const main = tint || (scene === 'genres' ? teal : red)
  ring(421,203,177,main)
  for(let i=0; i<70; i++) {
    g.globalAlpha = .05 + rand() * .28
    ring(421,203,174-i*2.35,null,ink,.25+rand()*.65)
  }
  g.globalAlpha = 1
  for (const [x,y,tint] of [[289,91,main],[570,256,main],[192,280,paper],[560,105,ink]] as const) {
    splatter(x,y,105,70,260,tint)
  }
  // Sound waves with slight offsets between ink colors.
  for (let j = 0; j < 19; j++) {
    g.beginPath()
    g.moveTo(44+j*3,245-j*5)
    g.bezierCurveTo(199,348-j*9,289,117+j*5,407,195)
    g.bezierCurveTo(592,291+j*3,597,50+j*3,695-j*2,111+j*6)
    g.lineWidth = j%6 === 0 ? 1.65 : .7
    g.strokeStyle = j<13 ? paper : teal
    g.stroke()
  }
  for(const [x,y] of [[171,110],[633,290],[327,39],[668,83]]) {
    shape([x-6,y,x+6,y],null,paper,1.3)
    shape([x,y-6,x,y+6],null,paper,1.3)
  }
  // Halftone dots along the edge of the disc.
  for(let y=45; y<388; y+=4) for(let x=401+(y%8)/2; x<611; x+=4){
    const d = Math.hypot(x-414,y-186)
    if(d < 170) ring(x,y,Math.max(.15, (x-411)*.007),ink)
  }
  function cone(x: number, y: number, r: number) {
    ring(x,y,r,ink,paper,1.4)
    ring(x,y,r*.92,paper)
    ring(x,y,r*.88,ink)
    for(let i=0;i<8;i++){
      const a = i*tau/8+.39
      ring(x+Math.cos(a)*r*.95, y+Math.sin(a)*r*.95,1.1,paper)
    }
    for (let i=0;i<14;i++) {
      g.beginPath()
      g.arc(x,y,r*(.83-i*.04),2.37-i*.037,5.75-i*.045)
      g.strokeStyle = i === 1 ? paper : '#aaa18d'
      g.lineWidth = i===1 ? 2 : .65
      g.stroke()
    }
    ring(x,y,r*.7,null,paper,.8)
    ring(x,y,r*.31,ink,paper,1.3)
    g.beginPath();g.arc(x+1,y+1,r*.24,3.54,5.13);paint(null,paper,2)
  }
  function cab(x: number, y: number, w: number, h: number, kind: string) {
    g.save()
    g.translate(x,y)
    const depth = kind === 'high' ? 17 : 32
    const e = depth*.4
    shape([0,0,-depth,-e,-depth,h-e,0,h],ink,paper,1.4)
    shape([0,0,-depth,-e,w-depth,-e,w,0],ink,paper,1)
    for (let i=2;i<depth;i+=3) {
      shape([-i,-.4*i+1,-i,h-.4*i-1],null,paper,.4)
      shape([-i,-.4*i,w-i,-.4*i],null,paper,.55)
    }
    box(-depth*.79,h*.49-12,depth*.54,19,ink,paper,.7)
    box(0,0,w,h,ink,paper,2.2)
    box(3.2,3.2,w-6.4,h-6.4,null,paper,.8)
    for(const i of [6,w-6]) for(const j of [6,h-6]) ring(i,j,1.1,paper)
    if (kind === 'scoop') {
      cone(w/2,w*.46,w*.4)
      const t = w*.9
      shape([6,t,w-6,t,w-6,h-6,6,h-6],paper)
      shape([8,t+3,w-9,t+3,w-22,h-15,20,h-15],ink)
      for(let j=0;j<6;j++) {
        const d = j*1.6
        shape([8+d,t+2,18+d,h-9,w-18-d,h-9,w-8-d,t+2],null,ink,.7)
      }
      box(12,t+1,w-24,2.5,ink)
      box(19,h-15,w-38,3,ink)
    } else if (kind === 'high') {
      const b = w/2
      shape([7,6,w-7,6,w-7,h-6,7,h-6],paper)
      shape([8,6,w-10,6,b+8,h*.41,b-8,h*.41],ink)
      shape([8,h-6,w-10,h-6,b+8,h*.59,b-8,h*.59],ink)
      for (let j = 0; j<6; j++) {
        shape([9+j*3,7,b-9,h/2,w-9-j*3,h-7],null,ink,.7)
        shape([w-9-j*3,7,b+9,h/2,9+j*3,h-7],null,ink,.7)
      }
      box(b-9,h*.4,18,h*.2,ink)
    } else {
      cone(w/2,h/2,Math.min(w,h)*.43)
      for(let j=0; j<4; j++){
        box(7+j*3,8,1,7,paper)
        box(w-8-j*3,h-15,1,7,paper)
      }
    }
    g.restore()
  }
  if (speakers) {
    g.save()
    g.translate(239,93)
    g.transform(1,-.078,.035,1,0,0)
    // Staggered cabinets, horns and drivers.
    for(let i=3; i>=0; i--) {
      const x = i*84, offset = i===1 || i===2 ? 0 : 35
      cab(x,162,82,119,'scoop')
      cab(x-1,offset+43,82,117-offset,'mid')
      cab(x+3,offset+5,73,36,'high')
    }
    for(let i = 1; i>=0; i--) {
      cab(95+i*75,-29,71,31,'high')
    }
    for(const x of [79,248]) {
      box(x,38,5,243,red,ink,.9)
      box(x-1,183,7,12,paper,ink)
      box(x,185,5,4,ink)
    }
    for(let i=0; i<130; i++) {
      const x = rand()*438 - 80
      const y = 282 + rand()**2*14
      box(x,y,rand()*54,rand()*2.9,i%4===0 ? red : paper)
    }
    g.restore()
    for(let j=0;j<3;j++){
      g.beginPath();g.moveTo(273,315+j*4);g.bezierCurveTo(140,383,183,284,120,349+j*4)
      paint(null,j===1 ? ink : teal,1.8)
    }
    splatter(259,360,120,30,270,paper)
    splatter(551,335,116,44,300,red)
  } else {
    g.save();g.translate(395,204);g.rotate(-.27)
    ring(0,0,153,ink,paper,2)
    for(let i=0;i<60;i++){
      g.beginPath(); g.arc(0,0,150-i*1.64,.08+rand()*.42,3+rand()*.8)
      paint(null,paper,.4);g.rotate(Math.PI)
    }
    ring(0,0,51,paper);ring(0,0,48,null,ink)
    ring(0,0,6,ink); box(-27,20,54,4,ink);box(-16,27,32,1,ink)
    for(let i=0;i<16;i++)box(-22+i*3,-19,1.5,-rand()*14,ink)
    g.restore()
  }
  // Seeded grain stays consistent between renders.
  const data = g.getImageData(0,0,canvas.width,canvas.height)
  const pixels = data.data
  for (let i=0; i<pixels.length; i+=4) {
    if (!pixels[i+3]) continue
    const u = rand(), noise = (rand()-.5)*68
    if (u < .047) pixels[i+3]=0
    else if (u>.977) {pixels[i]=238; pixels[i+1]=222; pixels[i+2]=193}
    else for(let j=0; j<3; j++) pixels[i+j]+=noise
  }
  g.putImageData(data,0,0)
}
