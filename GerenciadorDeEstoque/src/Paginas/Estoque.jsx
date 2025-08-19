import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Estoque() {
  const [produtos, setProdutos] = useState(
    JSON.parse(localStorage.getItem("produtos")) || []
  );

  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");

  const [editandoId, setEditandoId] = useState(null);
  const [novoPreco, setNovoPreco] = useState("");
  const [novaQuantidade, setNovaQuantidade] = useState("");

  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos));
  }, [produtos]);

  const adicionarProduto = () => {
    if (!nome || !quantidade || !preco) return;

    const novoProduto = {
      id: Date.now(),
      nome,
      quantidade: Number(quantidade),
      preco: Number(preco),
    };

    setProdutos([...produtos, novoProduto]);
    setNome("");
    setQuantidade("");
    setPreco("");
  };

  const removerProduto = (id) => {
    setProdutos(produtos.filter((p) => p.id !== id));
  };

  const salvarEdicao = (id) => {
    setProdutos(
      produtos.map((p) =>
        p.id === id
          ? { ...p, preco: Number(novoPreco), quantidade: Number(novaQuantidade) }
          : p
      )
    );
    setEditandoId(null);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Gerenciador de Estoque</h1>
      <Link to="/"><button>Home</button></Link>
      <Link to="/Relatorios"><button>Relatorios</button></Link>

      <br />
      <input
        type="text"
        placeholder="Nome do produto"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Quantidade"
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />
      <button onClick={adicionarProduto}>Adicionar</button>

      <hr />

      <table border="1" style={{ margin: "0 auto", borderCollapse: "collapse", width: "80%" }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Quantidade</th>
            <th>Preço (R$)</th>
            <th>Total (R$)</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td>{p.nome}</td>

              <td>
                {editandoId === p.id ? (
                  <input
                    type="number"
                    value={novaQuantidade}
                    onChange={(e) => setNovaQuantidade(e.target.value)}
                  />
                ) : (
                  p.quantidade
                )}
              </td>
              <td>
                {editandoId === p.id ? (
                  <input
                    type="number"
                    value={novoPreco}
                    onChange={(e) => setNovoPreco(e.target.value)}
                  />
                ) : (
                  p.preco.toFixed(2)
                )}
              </td>

              <td>{(p.quantidade * p.preco).toFixed(2)}</td>
              <td>
                {editandoId === p.id ? (
                  <>
                    <button onClick={() => salvarEdicao(p.id)}>Salvar</button>
                    <button onClick={() => setEditandoId(null)}>Cancelar</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditandoId(p.id);
                        setNovaQuantidade(p.quantidade);
                        setNovoPreco(p.preco);
                      }}
                    >
                      Editar
                    </button>
                    <button onClick={() => removerProduto(p.id)}>Remover</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Estoque;
