import { Link } from "react-router-dom";
import { useState } from "react";

function Relatorios({ produtos }) {
  const totalTipoProdutos = produtos ? produtos.length : 0;
  const valorTotal = produtos
    ? produtos.reduce((acc, p) => acc + p.quantidade * p.preco, 0)
    : 0;
  const totalProdutos = produtos
    ? produtos.reduce((acc, p) => acc + p.quantidade, 0)
    : 0;
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Relatórios do Estoque</h1>
      <Link to="/">
        <button>Home</button>
      </Link>
      <Link to="/estoque">
        <button>Estoque</button>
      </Link>
      <p>Total tipos de produtos: {totalTipoProdutos}</p>
      <p>Total de produto: {totalProdutos}</p>
      <p>Valor total do estoque: R$ {valorTotal.toFixed(2)}</p>

      <table
        border="1"
        style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}
      >
        <thead>
          <tr>
            <th>Nome</th>
            <th>Quantidade</th>
            <th>Preço (R$)</th>
            <th>Total (R$)</th>
            <th>Ações</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td>{p.nome}</td>
              <td>{p.quantidade}</td>
              <td>{p.preco.toFixed(2)}</td>
              <td>{(p.quantidade * p.preco).toFixed(2)}</td>
              <td>
                <button onClick={() => removerProduto(p.id)}>Remover</button>
              </td>
              <td style={{ color: p.quantidade <= 10 ? "red" : "green" }}>
                {p.quantidade <= 10 ? "Falta" : "Ok"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Relatorios;
