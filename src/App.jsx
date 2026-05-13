import './App.css'
import { Routes, Route, Link} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'


function App() {
  return (
    <div>
      <nav style={{
        padding: '20px',
        background: '#c17f4a',
        display: 'flex',
        
      }}>
        <Link to="/" style={{color: 'white'}}>Начало</Link>
        <Link to="/about" style={{color: 'white'}}>За проекта </Link>
        </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      
    </div>
  )
}

export default App