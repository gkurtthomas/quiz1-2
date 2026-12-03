import { useState } from 'react'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import SubsidiaryCard from '../components/ui/SubsidiaryCard'
import { businesses, categories } from '../data/businesses'

export default function Businesses() {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleBusinesses = activeCategory === 'All'
    ? businesses
    : businesses.filter((business) => business.category === activeCategory)

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <PageHeader
          eyebrow="Our businesses"
          title="Berkshire Hathaway businesses"
          description="Here are a few companies that are part of Berkshire Hathaway."
        />
        <section className="container py-4">
          <label className="form-label" htmlFor="business-category">Show a category</label>
          <select
            className="form-select mb-4"
            id="business-category"
            value={activeCategory}
            onChange={(event) => setActiveCategory(event.target.value)}
          >
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <div className="row g-3">
            {visibleBusinesses.map((business) => (
              <div className="col-md-6 col-lg-4" key={business.slug}>
                <SubsidiaryCard business={business} />
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
