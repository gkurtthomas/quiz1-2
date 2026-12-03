import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import BusinessDetail from './pages/BusinessDetail'
import Businesses from './pages/Businesses'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Investors from './pages/Investors'
import Leadership from './pages/Leadership'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/businesses" element={<Businesses />} />
      <Route path="/businesses/:slug" element={<BusinessDetail />} />
      <Route path="/leadership" element={<Leadership />} />
      <Route path="/investors" element={<Investors />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}