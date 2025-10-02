import React, { useState } from "react";
import NewTodo from "./components/todoList"
import Form from "./components/todoInput"
import "./App.css"

function App() {
    const [todoList, setTodoList] = useState([])

    function formSubmit(event, todo) {
        event.preventDefault()
        setTodoList(prevValue => {
            return (
                [...prevValue, {
                    key: new Date().getTime(),
                    todo: todo
                }]
            )
        })
    }

    function deleteTodo(id) {
        setTodoList(prevValue => {
            return (
                prevValue.filter(todo => todo.key !== id)
            )
        })
    }

    return (
        <div className="app-container">
            <div className="notepad dark">
                <h1>Todo List</h1>
                <Form onSubmit={formSubmit} />
                <ul>
                    {todoList.map((todo) => {
                        return (
                            <NewTodo onClick={deleteTodo} key={todo.key} todo={todo.todo} id={todo.key} />
                        )
                    })}
                </ul>
            </div>
            <footer className="footer">
                <p>
                    Mohammad.km
                </p>
            </footer>
        </div>
    )
}

export default App