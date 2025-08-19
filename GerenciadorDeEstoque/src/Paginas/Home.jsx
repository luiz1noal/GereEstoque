import { useState } from 'react'
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Gerenciador de Estoque</h1>

      <Link to="/estoque">
        <button>Estoque</button>
      </Link>
      <br /><br />
      <Link to="/relatorios">
        <button>Relatórios</button>
      </Link>
      
    </div>
  );
}

export default Home;
