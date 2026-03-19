const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const id = params.get('id');

const container = document.getElementById('container');

async function buscarLivro() {
  try {
    const response = await fetch(`http://localhost:3000/livros/${id}`);
    const livro = await response.json();

    if (!response.ok) {
      container.innerHTML = `<p>${livro.error || 'Livro não encontrado.'}</p>`;
      return;
    }

    document.title = livro.nome;

    const div = document.createElement('div');
    const div2 = document.createElement('div');

    const nome = document.createElement('h2');
    const imagem = document.createElement('img');
    const preco = document.createElement('p');
    const descricao = document.createElement('p');
    const btnExcluir = document.createElement('button');

    nome.innerText = livro.nome;
    imagem.src = livro.imagem;
    imagem.alt = livro.nome;
    preco.innerText = `R$ ${livro.preco}`;
    descricao.innerText = livro.descricao;

    btnExcluir.setAttribute('id', 'btnExcluir');
    btnExcluir.innerText = 'Excluir';
    btnExcluir.addEventListener('click', fetchExcluir);

    div.appendChild(imagem);

    div2.appendChild(nome);
    div2.appendChild(preco);
    div2.appendChild(descricao);
    div2.appendChild(btnExcluir);

    container.appendChild(div);
    container.appendChild(div2);
  } catch (error) {
    container.innerHTML = '<p>Erro ao buscar livro.</p>';
  }
}

async function fetchExcluir() {
  try {
    const response = await fetch(`http://localhost:3000/livros/${id}`, {
      method: 'DELETE'
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);
      window.location.href = './index.html';
    } else {
      alert(data.error || 'Erro ao deletar livro.');
    }
  } catch (error) {
    alert('Erro ao deletar livro.');
  }
}

buscarLivro();
