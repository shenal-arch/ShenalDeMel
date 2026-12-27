import {createServer} from 'vite'
import {readFileSync, writeFileSync} from 'node:fs'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'
const server=await createServer({server:{middlewareMode:true, hmr:false,watch:null},appType:'custom',ssr:{noExternal:['@phosphor-icons/react']}})
try {
  const {App}=await server.ssrLoadModule('/src/App.jsx')
  const html=renderToString(createElement(App))
  const template=readFileSync('dist/index.html','utf8')
  const preload=html.match(/<link [^>]*rel="preload"[^>]*>/g)||[]
  const body=html.replace(/<link [^>]*rel="preload"[^>]*>/g,'')
  if(!body.includes('Senior Product')||!body.includes('KoachHub'))throw Error('Missing homepage content')
  writeFileSync('dist/index.html',template.replace('</head>',()=>preload.join('')+'</head>').replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>'))
} finally { await server.close() }


// Keep existing public links accessible on static hosting without an SPA fallback.
const {mkdirSync,copyFileSync} = await import('node:fs')
for(const route of ['about','contact','portfolio','case-studies','case-studies/koachhub','case-studies/esana']) {
  mkdirSync('dist/'+route,{recursive:true})
  copyFileSync('dist/index.html','dist/'+route+'/index.html')
}
