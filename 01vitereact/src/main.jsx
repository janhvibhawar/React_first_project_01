import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return(
    <div>
      <h1>Custom App!!</h1>
    </div>
  )
}

// const ReactElement = {
//     type:'a',
//     props:{
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit Google</a>
)

const anotherUser = " I am react"


const reactElement = React.createElement(         //babel inject this method
    'a',
    {href:'https://google.com', target: '_blank'},
    'click me to visit google',
    anotherUser
)


createRoot(document.getElementById('root')).render(
 
    reactElement
  
)
