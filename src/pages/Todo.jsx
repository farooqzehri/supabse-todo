import  { useState } from 'react'
import { supabase } from '../config/supabase'

function Todo() {
    const [title , setTitle] = useState('')
    const [todo , setTodo] = useState([])

    const addTodo = async (e) => {
        e.preventDefault()
        todo.push(title)
        console.log(todo);

        const {data  , error } = await supabase
        .from('todo')
        .insert([{title: title , description: description}])
        .select()

        if (error) {
            console.log(error.message)
        }else{
            console.log(data);
            
        }

        
    }
  return (
  <>
  <form onSubmit={addTodo}>
    <input type="text" placeholder='Enter your Todo..'  value={title} onChange={(e) => setTitle(e.target.value)}/>
    <button type='submit'>Add Todo</button>
  </form>
  </>
  )
}

export default Todo