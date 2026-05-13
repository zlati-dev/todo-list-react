import { useState, useEffect } from 'react'
import TodoItem from './TodoItem'

function Home() {
    const [задачи, setЗадачи] = useState(() => {
        const запазени = localStorage.getItem('задачи')
        return запазени ? JSON.parse(запазени) : []
    })
    const [нова, setНова] = useState('')
    useEffect(() => {
        localStorage.setItem('задачи', JSON.stringify(задачи))
    }, [задачи])

    const добави = () => {
        if (нова === '') return
        setЗадачи([...задачи, { id: Date.now(), текст: нова, завършена: false }])
        setНова('')
    }

    const изтрий = (id) => {
        setЗадачи(задачи.filter(з => з.id !== id))
    }

    const завърши = (id) => {
        setЗадачи(задачи.map(з =>
            з.id === id ? { ...з, завършена: !з.завършена } : з
        ))
    }

    const handleEnter = (e) => {
        if (e.key === 'Enter') добави()
    }

    return (
        <div className="container">
            <h1>Моите задачи</h1>
            <div className="input-area">
                <input
                    value={нова}
                    onChange={(e) => setНова(e.target.value)}
                    onKeyDown={handleEnter}
                    placeholder="Нова задача..."
                />
                <button onClick={добави}>Добави</button>
            </div>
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

export default Home