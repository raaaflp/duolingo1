import {View, StyleSheet, Text, TextInput, Alert} from 'react-native';
import { Card } from 'react-native-paper';
import { useState } from 'react';
import Btn from '../components/Btn';
import Btnvoltar from '../components/Btnvoltar';

export default function Signin({navigation}) {
const [usuario, setUsuario] = useState ('');
const [senha, setSenha] = useState ('');

function validarCadastro() {
  console.log("Botão clicado");

  if (usuario.trim() !== '' && senha.trim() !== '') {
    navigation.replace('Home');
  } else {
    Alert.alert("Erro", "Preencha todos os campos.");
  }
}

  return (
    <View style={styles.container}>
      <Btnvoltar onPress={() => navigation.navigate('Login')} />
      <Card style={styles.carta}>
        <Text style={styles.titulo}>Criar conta</Text> 

          <TextInput style={styles.input}
          placeholder="Usuário"
          value={usuario}
          onChangeText={setUsuario} />

          <TextInput style={styles.input}
          placeholder="Senha"
          value={senha}
          secureTextEntry
          onChangeText={setSenha} />

        <Btn titulo = "Cadastrar" cor = '#33e629' cortexto = 'white' 
        onPress={validarCadastro} />
      </Card>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#787878',
    padding: 8,
  },
  carta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    marginTop: 10,
    marginBottom: 50,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    justifyContent: 'center',
    backgroundColor: '#d6d6d6',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 9,
  }
});