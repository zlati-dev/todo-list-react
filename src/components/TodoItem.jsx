function TodoItem({задача, завърши, изтрий}) {
    return (
      <li style={{
        textDecoration: задача.завършена ? 'line-through' : 'none',
        listStyle: 'none',
        background: '#fffaf3',
        padding: '15px',
        margin: '10px 0',
        borderRadius: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {задача.текст}
        <div>
          <button onClick={() => завърши(задача.id)}>✅</button>
          <button onClick={() => изтрий(задача.id)}>❌</button>
        </div>
      </li>
    )
  } 
export default TodoItem
    
