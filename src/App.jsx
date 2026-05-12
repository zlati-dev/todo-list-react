import TodoItem from './components/TodoItem'
import './App.css'
import {useState} from 'react'
function App() {
  const [задачи,setЗадачи] = useState([])
  const [нова,setНова] = useState ('')

  const добави = () => {
    if (нова === '') return
    setЗадачи([...задачи,{id:Date.now(),текст:нова,завършена:false }])
    setНова('')
  }

  const изтрий = (id) => {
    setЗадачи(задачи.filter(з => з.id !== id))

  }
  const завърши = (id) => {
    setЗадачи(задачи.map(з => з.id === id ?{...з, завършена: !з.завършена} : з

    ))

  }
  const handleEnter = (e) => {
    if (e.key === 'Enter') {
      добави()
    }
  }
  return (
    <div className="conainer">
      <h1>Моите задачи</h1>
      <input
      value={нова}
      onChange={(e) => setНова(e.target.value)}
      onKeyDown={handleEnter}
      placeholder='Нова задача...'
      />
      <button onClick={добави}>Добави</button>
      <ul>
        {задачи.map(з => (
             <TodoItem
              key={з.id}
              задача={з}
              завърши={завърши}
              изтрий={изтрий}
             />   
        ))}

      </ul>
      <p>Общо: {задачи.length}</p>
    </div>
  )
}

export default App