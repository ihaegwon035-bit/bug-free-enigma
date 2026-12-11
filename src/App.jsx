import Header from './components/Header'
import Hero from './components/Hero'
import CategoryQuickLinks from './components/CategoryQuickLinks'
import ProductGrid from './components/ProductGrid'
import PromoBanners from './components/PromoBanners'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <CategoryQuickLinks />
        <ProductGrid />
        <PromoBanners />
      </main>
      <Footer />
    </div>
  )
}
