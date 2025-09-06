import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

import Home from './home.jsx'
import Hook from './hooks.jsx'
import Changer from './bgchanger.jsx'
const Component = React.createElement(
  'a',
  {href : 'https://google.com', target : '_self'},
  'click me'
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* {Component} */}
    {/* <Home /> */}
    <App />
    {/* <Hook /> */}
    {/* <Changer /> */}
  </React.StrictMode>,
)
  