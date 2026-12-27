import React from 'react'
import {createRoot, hydrateRoot} from 'react-dom/client'
import {App} from './App.jsx'
import './styles.css'

const legacy = new Map([
  ['/about','about'], ['/portfolio','all'], ['/contact','contact'],
  ['/case-studies','work'], ['/case-studies/koachhub','koachhub'],
  ['/case-studies/esana','esana']
])
const section=legacy.get(location.pathname.replace(/\/$/,''))
if (section) {
  const fragment=location.hash || ('#'+section)
  history.replaceState(history.state,'','/'+location.search+fragment)
}

const root = document.getElementById('root')
const app = <React.StrictMode><App/></React.StrictMode>
if(root.hasChildNodes() && !location.hash) hydrateRoot(root,app)
else createRoot(root).render(app)
