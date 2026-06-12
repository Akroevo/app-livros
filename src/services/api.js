const API_URL = 'http://192.168.1.12:3000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensagem || 'Erro na requisição');
  }

  return data;
}

export function listarLivros() {
  return request('/livros');
}

export function criarLivro(livro) {
  return request('/livros', {
    method: 'POST',
    body: JSON.stringify(livro),
  });
}

export function atualizarLivro(id, livro) {
  return request(`/livros/${id}`, {
    method: 'PUT',
    body: JSON.stringify(livro),
  });
}

export function deletarLivro(id) {
  return request(`/livros/${id}`, {
    method: 'DELETE',
  });
}
