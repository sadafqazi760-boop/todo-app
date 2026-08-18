import {useState} from 'react';
import "./Todo.css";
function TodoApp() {
  const[text,setText] = useState("");
  const [Todos,setTodos] = useState([]);
  function addTodo(){
    if (text==="")return;
    const newTodo={
      id:Date.now(),
      text:text,
    };
    setTodos([...Todos,newTodo]);
    setText("");
  }
  function removeTodo(id){
const newlist= Todos.filter((todos)=> todos.id!==id);
setTodos(newlist);
  }
  return (
    <div className='App'>
      <h1>Todo list</h1>
      
        <input type="text" placeholder='Enter your task'
        value={text}
        onChange={(e)=>setText(e.target.value)}
        />
        <button onClick={addTodo}>Save</button>
    <ul>
      {Todos.map((todo)=>(
        <li key={todo.id} className="todo-item">
          <span className="todo-text">{todo.text}</span>
          <button onClick={()=>
            removeTodo(todo.id)} className="remove-btn">
              Remove
            </button>
        </li>
      ))}
    </ul>
        
      </div>
  );
}

export default TodoApp; 