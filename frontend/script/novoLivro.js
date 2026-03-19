const url = 'http://localhost:3000/livros';

const formLivro = document.getElementById('formLivro');
const nome = document.getElementById('nome');
const imagem = document.getElementById('imagem');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');

formLivro.addEventListener('submit', async (event) => {
  event.preventDefault();

  const novoLivro = {
    nome: nome.value,
    imagem: imagem.value,
    descricao: descricao.value,
    preco: Number(preco.value)
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(novoLivro)
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);
      formLivro.reset();
    } else {
      alert(data.error || 'Erro ao cadastrar livro.');
    }
  } catch (error) {
    alert('Erro ao cadastrar livro.');
  }
});
