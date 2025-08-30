import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import HomePage from './components/HomePage/homePage.jsx'
import AppSystem from './components/App-System-Btns/appSystem.jsx'
import Button1 from './components/App-System-Btns/Button1/button1.jsx'
import Button2 from './components/App-System-Btns/Button2/button2.jsx'
import { HashRouter, Route, Routes } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path='/homepage' element={<HomePage />} />
      <Route path='/appsystem' element={<AppSystem />} />
      <Route path='/button1' element={<Button1 />} />
      <Route path='/button2' element={<Button2 />} />
    </Routes>
  </HashRouter>
)
