import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom';
import './index.css'
import App from './App.jsx'
import Page from './components/SamplePage.jsx'

const root = createRoot(document.getElementById('root'));
console.log(<h1>Fun facts about React!</h1>)
root.render(
  <App />
)




