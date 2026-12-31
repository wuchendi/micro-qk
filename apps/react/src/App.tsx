import './App.css'

import { BrowserRouter, Link, Route, Routes } from 'react-router'

import About from './views/About'
import Home from './views/Home'

export default function App({ basename }: { basename: string }) {
  return (
    <BrowserRouter basename={basename}>
      <div className="nav">
        <Link to="/">index</Link> | <Link to="/about">about</Link>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
