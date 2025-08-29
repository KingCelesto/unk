import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Greetings from './components/Greetings'
import Mai from './components/Mai'
import { BrowserRouter } from 'react-router'

function App() {
  const title = "yo";
  const it = "Danisoft";
  return (
    <BrowserRouter>
    <div class="pattern"></div>
    <main className="">  
      <Nav />
      <Hero />
      {/* <Greetings title={title} it={it}/> */}
      <Mai />
      <Footer />
      </main>
    </BrowserRouter>
  )
}

export default App