import { defineConfig } from 'astro/config'
import { refresh } from './scripts/refresh.ts'
import { refreshRomania } from './scripts/refresh-romania.ts'
let timer: ReturnType<typeof setInterval> | undefined

export default defineConfig({
  base: process.env.SITE_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: {enabled:false},
  integrations: [{
    name:'musik-values-feeds',
    hooks:{
      'astro:server:start'(){
        const update = () => {
          void refresh(true).catch(error=>console.warn('Feed refresh deferred:',error.message))
          void refreshRomania('dev')
        }
        void update()
        timer = setInterval(update, 15*60*1000)
        timer.unref()
      },
      'astro:server:done'(){clearInterval(timer)}
    }
  }]
})
