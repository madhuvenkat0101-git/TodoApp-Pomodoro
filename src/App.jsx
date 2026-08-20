import { React, useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TodoApp from "./components/Todo";
import './App.css'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TodoApp />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
