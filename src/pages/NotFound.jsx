import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'

export default function NotFound() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="container py-5">
        <h1>Page not found</h1>
        <p>Sorry, we couldn't find that page.</p>
        <Link to="/">Go to the home page</Link>
      </main>
      <Footer />
    </div>
  )
}
