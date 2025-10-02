import React, { useState } from "react";
import NewTodo from "./components/todoList"
import "./App.css"

function App() {
    const [todo, setTodo] = useState("")
    const [todoList, setTodoList] = useState([])

    function inputValue(event) {
        const value = event.target.value
        setTodo(value)
    }

    function formSubmit(event) {
        event.preventDefault()
        setTodoList(prevValue => {
            return (
                [...prevValue, {
                    key: new Date().getTime(),
                    todo: todo
                }]
            )
        })
        setTodo("")
    }
    function deleteTodo(id) {
        setTodoList(prevValue=>{
            return(
                prevValue.filter(todo => todo.key !== id)
            )
        })
    }

    return (
        <div className="notepad dark">
            <h1>Todo List</h1>
            <form onSubmit={formSubmit} className="todo-form" >
                <input type="text" name="todo" onChange={inputValue} value={todo} autoComplete="off" autoFocus="on" required className="todo-input" placeholder="Add a new todo..." />
                <button type="submit" className="todo-button">add</button>
            </form>
            <ul>
                {todoList.map((todo) => {
                    return (
                        <NewTodo onClick={deleteTodo} key={todo.key} todo={todo.todo} id={todo.key} />
                    )
                })}
            </ul>
        </div>
    )
}

export default App