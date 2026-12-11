import Header from './components/Header'
import Hero from './components/Hero'
import Company from './components/Company'
import Products from './components/Products'
import Equipment from './components/Equipment'
import Quote from './components/Quote'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Company />
        <Products />
        <Equipment />
        <Quote />
      </main>
      <Footer />
    </div>
  )
}
