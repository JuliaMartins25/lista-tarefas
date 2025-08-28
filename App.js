import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    async function carregarTarefas() {
      const tarefasSalvas = await AsyncStorage.getItem("tarefas");
      if (tarefasSalvas) {
        setTarefas(JSON.parse(tarefasSalvas));
      }
    }
    carregarTarefas();
  }, []);

  // Salva no AsyncStorage sempre que tarefas mudam
  useEffect(() => {
    AsyncStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  const salvarTarefa = () => {
    if (tarefa === "") {
      alert("Digite uma tarefa primeiro");
      return;
    }
    setTarefas([...tarefas, { id: Date.now().toString(), texto: tarefa }]);
    setTarefa("");
    alert("Tarefa salva com sucesso");
  };

  // Excluir tarefa individual
  const excluirTarefa = (id) => {
    const novasTarefas = tarefas.filter(item => item.id !== id);
    setTarefas(novasTarefas);
  };

  // Limpar todas as tarefas
  const limparTodasTarefas = async () => {
    await AsyncStorage.removeItem("tarefas");
    setTarefas([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Lista de tarefas! 📝</Text>
      <FlatList
        style={{ maxHeight: 200 }}
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemTarefa}>
            <Text>{item.texto}</Text>
            <TouchableOpacity onPress={() => excluirTarefa(item.id)}>
              <Text style={styles.excluir}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            Nenhuma tarefa adicionada
          </Text>
        }
      />
      <TextInput
        style={styles.input}
        value={tarefa}
        onChangeText={setTarefa}
        placeholder="Digite sua tarefa"
      />
      <Button title="Salvar Tarefa" color="#ADD8E6" onPress={salvarTarefa} />
      <Button title="Limpar Tudo" color="#FF69B4" onPress={limparTodasTarefas} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FFB6C1",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#FF69B4",
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
  },
  itemTarefa: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  excluir: {
    color: "#FF69B4",
    fontWeight: "bold",
    marginLeft: 10,
  },
});