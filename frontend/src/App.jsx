import Footer from './Layout/Footer'
import Header from './Layout/Header'
import MainRoute from './Routes/MainRoute'

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main id="main-content" className="flex-1">
        <MainRoute />
      </main>

      <Footer />
    </div>
  )
}

export default App
