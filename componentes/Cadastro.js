import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Cadastro() {
    const [nomeUsuario, setNomeUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [listaUsuarios, setListaUsuarios] = useState([]);

    const cadastrar = async () => {
        const obj = {
            nomeUsuario, senha
        }

        const copy = [...listaUsuarios, obj]

        await AsyncStorage.setItem('usuarios', JSON.stringify(copy));
        setListaUsuarios(copy);


        alert('Cadastrado com sucesso!');
    }

    return (
        <View>
            <Text>Cadastro</Text>
            <TextInput placeholder="Nome de Usuario"
                value={nomeUsuario}
                onChangeText={setNomeUsuario} />
            <TextInput placeholder="Senha"
                value={senha}
                onChangeText={setSenha} />
            <Button title="Cadastrar"
                color='#555'
                onPress={cadastrar}  >
            </Button>
        </View>
    )
}