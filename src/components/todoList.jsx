import React, { useState } from "react";

function todoList(props) {
    const [isChecked, setIsChecked] = useState(false)

    function handleCheck() {
        setIsChecked(prev => {
            return (
                !prev
            )
        })
    }

    const todoStyle = {
        textDecoration: isChecked === true ? "line-through" : "none" ,
    }
    return (
        <div className="todoContainer">
            <div className="checkbox-wrapper-31">
                <input type="checkbox" onClick={handleCheck} />
                <svg viewBox="0 0 35.6 42.6">
                    <circle className="background" cx="17.8" cy="17.8" r="17.8"></circle>
                    <circle className="stroke" cx="17.8" cy="17.8" r="14.37"></circle>
                    <polyline className="check" points="11.78 18.12 15.55 22.23 25.17 12.87"></polyline>
                </svg>
            </div>
            <li style={todoStyle} className="todo-item">
                {props.todo}
            </li>
            <button className="delTodo" onClick={() => {
                props.onClick(props.id)
            }}>❌</button>
        </div>

    )
}

export default todoList