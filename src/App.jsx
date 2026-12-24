import Header from './components/Header'
import Hero from './components/Hero'
import Company from './components/Company'
import Products from './components/Products'
import Equipment from './components/Equipment'
import Quote from './components/Quote'
import Footer from './components/Footer'
import EditPage from './pages/EditPage'
import { ContentProvider } from './ContentContext'
import './App.css'

function isEditPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return path === '/edit'
}

export default function App() {
  if (isEditPath()) {
    return (
      <ContentProvider>
        <EditPage />
      </ContentProvider>
    )
  }

  return (
    <ContentProvider>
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
    </ContentProvider>
  )
}
