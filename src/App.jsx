import './App.css'
import DigitalOcean from './components/DigitalOcean'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import Header from './components/Header'
import Main from './components/Main'
import Prices from './components/Prices'
import Process from './components/Process'

function App() {

  return (
    <>
    <DigitalOcean />
    <Header/>
    <Main/>
    <Process/>
    <Prices/>
    <FAQ/>
    <Footer/>
    <div className="background-color"></div>
    </>
  )
}

export default App
