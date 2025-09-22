import React, { useState } from "react";
import {
  Button,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface EnderecoData {
  cep: string;
  address_type: string;
  address_name: string;
  address: string;
  state: string;
  district: string;
  lat: string;
  lng: string;
  city: string;
  city_ibge: string;
  ddd: string;
}

export default function Index() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState<EnderecoData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const buscarCep = async () => {
    if (cep.length < 8) {
      setError("Digite um CEP válido com 8 números.");
      setEndereco(null);
      return;
    }

    try {
      const response = await fetch(`https://cep.awesomeapi.com.br/json/${cep}`);
      const data = await response.json();

      if (data?.status === 400) {
        setError("CEP não encontrado.");
        setEndereco(null);
      } else {
        setEndereco(data);
        setError(null);
      }
    } catch (err) {
      setError("Erro ao buscar CEP.");
      setEndereco(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Busca CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        keyboardType="numeric"
        value={cep}
        onChangeText={setCep}
      />

      <Button title="Buscar" onPress={buscarCep} />

      {error && <Text style={styles.error}>{error}</Text>}

      {endereco && (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.resultado}>
            <Text>CEP: {endereco.cep}</Text>
            <Text>Rua: {endereco.address}</Text>
            <Text>Bairro: {endereco.district}</Text>
            <Text>Cidade: {endereco.city}</Text>
            <Text>Estado: {endereco.state}</Text>
          </View>
        </TouchableWithoutFeedback>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  error: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  resultado: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#f5f5f5",
  },
});
