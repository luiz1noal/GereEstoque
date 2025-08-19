import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './Paginas/Home'
import Estoque from "./Paginas/Estoque";
import Relatorios from "./Paginas/Relatorios";
import { useState } from 'react'
import './App.css'

function App() {

  const [produtos, setProdutos] = useState(
    JSON.parse(localStorage.getItem("produtos")) || []
  );

  return (
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home /> } />
        <Route path="/Estoque" element={<Estoque produtos={produtos} setProdutos={setProdutos} /> } />
        <Route path="/Relatorios" element={<Relatorios produtos={produtos} /> } />
      </Routes>
      </BrowserRouter>
  )
}

export default App;
