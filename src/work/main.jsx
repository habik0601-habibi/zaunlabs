import React from 'react'
import ReactDOM from 'react-dom/client'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Opening } from './sections/Opening'
import { Ivy } from './sections/Ivy'
import { Invoices } from './sections/Invoices'
import { Quarterlight } from './sections/Quarterlight'
import { Halfpast } from './sections/Halfpast'
import { Bough } from './sections/Bough'
import { More } from './sections/More'
import { Ending } from './sections/Ending'
import '../index.css'
import './work.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Navbar home="/" />
    <main className="showcase">
      <Opening />
      <Ivy />
      <Invoices />
      <Quarterlight />
      <Halfpast />
      <Bough />
      <More />
      <Ending />
    </main>
    <Footer home="/" />
  </React.StrictMode>,
)
