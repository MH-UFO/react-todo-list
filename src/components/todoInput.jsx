import React, { useState } from "react"

function todoForm(props) {
    const [todo, setTodo] = useState()

    function inputValue(event) {
        const value = event.target.value
        setTodo(value)
    }

    return (
        <form onSubmit={() => {
            props.onSubmit(event , todo) ;
            setTodo("")
        }} className="todo-form" >
            <input type="text" name="todo" onChange={inputValue} value={todo} autoComplete="off" autoFocus="on" required className="todo-input" placeholder="Add a new todo..." />
            <button type="submit" className="todo-button">add</button>
        </form>
    )
}

export default todoForm
