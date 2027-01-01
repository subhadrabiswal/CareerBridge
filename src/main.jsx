import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)






/*
  FILE: Application entry point that mounts the React app into index.html.
  CONTAINS: createRoot call rendering App inside React StrictMode.
  IMPORTS FROM: react, react-dom/client, ./App.jsx, ./index.css.
  USED BY: index.html.
*/
