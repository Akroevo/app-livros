import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  atualizarLivro,
  criarLivro,
  deletarLivro,
  listarLivros,
} from '../services/api';
import { styles } from '../styles/bookStyles';

const livroInicial = {
  titulo: '',
  autor: '',
  genero: '',
  anoPublicacao: '',
  nota: '',
  capa: '',
};

export default function BookScreen() {
  const [livros, setLivros] = useState([]);
  const [form, setForm] = useState(livroInicial);
  const [livroEditando, setLivroEditando] = useState(null);

  useEffect(() => {
    carregarLivros();
  }, []);

  async function carregarLivros() {
    try {
      const dados = await listarLivros();
      setLivros(dados);
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  function alterarCampo(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  function limparFormulario() {
    setForm(livroInicial);
    setLivroEditando(null);
  }

  async function salvarLivro() {
    if (!form.titulo || !form.autor || !form.genero || !form.anoPublicacao || !form.nota) {
      Alert.alert('Atenção', 'Preencha título, autor, gênero, ano e nota.');
      return;
    }

    const livro = {
      ...form,
      anoPublicacao: Number(form.anoPublicacao),
      nota: Number(form.nota),
    };

    try {
      if (livroEditando) {
        await atualizarLivro(livroEditando._id, livro);
      } else {
        await criarLivro(livro);
      }

      limparFormulario();
      carregarLivros();
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  function editarLivro(livro) {
    setLivroEditando(livro);
    setForm({
      titulo: livro.titulo,
      autor: livro.autor,
      genero: livro.genero,
      anoPublicacao: String(livro.anoPublicacao),
      nota: String(livro.nota),
      capa: livro.capa || '',
    });
  }

  function confirmarExclusao(id) {
    Alert.alert('Remover livro', 'Deseja remover este livro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletarLivro(id);
            carregarLivros();
          } catch (error) {
            Alert.alert('Erro', error.message);
          }
        },
      },
    ]);
  }

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        {!!item.capa && <Image source={{ uri: item.capa }} style={styles.bookCover} />}
        <Text style={styles.bookTitle}>{item.titulo}</Text>
        <Text style={styles.bookAuthor}>✍️ {item.autor}</Text>
        <Text style={styles.bookGenre}>📚 {item.genero}</Text>
        <Text style={styles.bookYear}>📅 {item.anoPublicacao}</Text>
        <Text style={styles.bookRating}>⭐ Nota: {item.nota}/10</Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.editButton} onPress={() => editarLivro(item)}>
            <Text style={styles.buttonText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={() => confirmarExclusao(item._id)}>
            <Text style={styles.buttonText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>📖 Catálogo de Livros</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título do livro"
          value={form.titulo}
          onChangeText={(valor) => alterarCampo('titulo', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Autor"
          value={form.autor}
          onChangeText={(valor) => alterarCampo('autor', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Gênero (ex: Romance, Ficção, Terror...)"
          value={form.genero}
          onChangeText={(valor) => alterarCampo('genero', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Ano de publicação"
          value={form.anoPublicacao}
          keyboardType="numeric"
          onChangeText={(valor) => alterarCampo('anoPublicacao', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="Nota de 0 a 10"
          value={form.nota}
          keyboardType="numeric"
          onChangeText={(valor) => alterarCampo('nota', valor)}
        />

        <TextInput
          style={styles.input}
          placeholder="URL da capa (opcional)"
          value={form.capa}
          onChangeText={(valor) => alterarCampo('capa', valor)}
        />

        <TouchableOpacity style={styles.button} onPress={salvarLivro}>
          <Text style={styles.buttonText}>
            {livroEditando ? 'Atualizar livro' : 'Cadastrar livro'}
          </Text>
        </TouchableOpacity>

        {livroEditando && (
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={limparFormulario}
          >
            <Text style={styles.buttonText}>Cancelar edição</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={livros}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum livro cadastrado.</Text>}
      />
    </KeyboardAvoidingView>
  );
}
