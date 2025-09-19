import { View, Text, Button, TextInput, StyleSheet } from 'react-native'
import { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login() {
    const [nomeUsuario, setNomeUsuario] = useState('');
    const [senha, setSenha] = useState('');

    const entrar = async () => {
        const data = await AsyncStorage.getItem('usuarios');
        const listaUsuarios = data ? JSON.parse(data) : [];

        let isValid = false;
        for (const index in listaUsuarios) {
            if (listaUsuarios[index] === nomeUsuario
                && listaUsuarios[index] === senha
            ) {
                isValid = true;
                break;
            }


        }
        if (isValid) {
            alert(nomeUsuario+'pode entrar');
        }else{
            alert(nomeUsuario+'não pode entrar');
        }
    }

        return (
            <View>
                <Text>Login</Text>
                <TextInput placeholder='Nome de usuário'
                    value={nomeUsuario}
                    onChangeText={setNomeUsuario}
                ></TextInput>


                <TextInput placeholder='Senha'
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry={true}
                ></TextInput>

                <Button title='Login' onPress={entrar}></Button>


            </View>
        )


    }