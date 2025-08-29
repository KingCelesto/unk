import React from 'react'

const Greetings = (props) => {
    return (
        <div>
            <h1>Hello, {props.title}. Welcome to {props.it}</h1>
        </div>
    )
}

export default Greetings