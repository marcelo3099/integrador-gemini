import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Cadastro() {
    // Estados para controlar os campos do formulário
    const [nomeUsuario, setNomeUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [listaUsuarios, setListaUsuarios] = useState('');
    
    // Estados para controlar o foco nos inputs
    const [inputFocus, setInputFocus] = useState({ nome: false, senha: false });
    
    // Estado para controlar o efeito de pressionar o botão
    const [buttonPressed, setButtonPressed] = useState(false);

    // Função para cadastrar um novo usuário
    const cadastrar = async () => {
        // Cria um objeto com os dados do usuário
        const obj = {
            nomeUsuario, 
            senha
        }

        // Adiciona o novo usuário à lista existente
        const copy = [...listaUsuarios, obj]

        // Salva a lista atualizada no armazenamento local
        await AsyncStorage.setItem('usuarios', JSON.stringify(copy));
        setListaUsuarios(copy);

        // Mostra mensagem de sucesso
        alert('Cadastrado com sucesso!');
        
        // Limpa os campos do formulário após o cadastro
        setNomeUsuario('');
        setSenha('');
    }

    return (
        // Container principal com fundo escuro
        <View style={styles.container}>
            {/* Container do formulário com fundo escuro */}
            <View style={styles.formContainer}>
                {/* Título do formulário */}
                <Text style={styles.title}>Cadastro</Text>
                
                {/* Container dos campos do formulário */}
                <View style={styles.form}>
                    {/* Campo de entrada para o nome de usuário */}
                    <TextInput 
                        style={[
                            styles.input, 
                            // Aplica estilo especial quando o input está em foco
                            inputFocus.nome && styles.inputFocused
                        ]}
                        placeholder="Nome de Usuário"
                        placeholderTextColor="#aaa" // Cor do texto placeholder
                        value={nomeUsuario}
                        onChangeText={setNomeUsuario}
                        // Eventos para controlar o estado de foco
                        onFocus={() => setInputFocus({...inputFocus, nome: true})}
                        onBlur={() => setInputFocus({...inputFocus, nome: false})}
                    />
                    
                    {/* Campo de entrada para a senha */}
                    <TextInput 
                        style={[
                            styles.input, 
                            // Aplica estilo especial quando o input está em foco
                            inputFocus.senha && styles.inputFocused
                        ]}
                        placeholder="Senha"
                        placeholderTextColor="#aaa" // Cor do texto placeholder
                        value={senha}
                        onChangeText={setSenha}
                        secureTextEntry={true} // Oculta o texto digitado (para senhas)
                        // Eventos para controlar o estado de foco
                        onFocus={() => setInputFocus({...inputFocus, senha: true})}
                        onBlur={() => setInputFocus({...inputFocus, senha: false})}
                    />
                    
                    {/* Botão de cadastro com efeitos de toque */}
                    <TouchableOpacity 
                        style={[
                            styles.button,
                            // Aplica estilo especial quando o botão está pressionado
                            buttonPressed && styles.buttonPressed
                        ]}
                        onPress={cadastrar}
                        activeOpacity={1} // Desativa o efeito de opacidade padrão
                        // Eventos para controlar o estado de pressionado
                        onPressIn={() => setButtonPressed(true)}  // Quando o botão é pressionado
                        onPressOut={() => setButtonPressed(false)} // Quando o botão é solto
                    >
                        <Text style={styles.buttonText}>Cadastrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

// Estilos da aplicação usando StyleSheet do React Native
const styles = StyleSheet.create({
    // Estilo do container principal
    container: {
        flex: 1, // Ocupa todo o espaço disponível
        padding: 20, // Espaçamento interno
        justifyContent: 'center', // Centraliza verticalmente
        alignItems: 'center', // Centraliza horizontalmente
        backgroundColor: 'transparent', // Fundo transparente para não afetar o fundo externo
    },
    
    // Estilo do container do formulário
    formContainer: {
        width: '100%', // Ocupa 100% da largura disponível
        maxWidth: 350, // Largura máxima do formulário
        backgroundColor: '#1c1c1e', // Fundo escuro (cinza muito escuro)
        borderRadius: 20, // Bordas arredondadas
        padding: 30, // Espaçamento interno
        borderWidth: 1, // Largura da borda
        borderColor: '#2c2c2e', // Cor da borda escura
    },
    
    // Estilo do título
    title: {
        fontSize: 36, // Tamanho da fonte
        fontWeight: '700', // Peso da fonte (negrito)
        textAlign: 'center', // Alinhamento centralizado
        marginBottom: 40, // Margem inferior
        color: '#fff', // Cor do texto branca
        letterSpacing: 1, // Espaçamento entre letras
        borderBottomWidth: 2, // Largura da linha inferior
        borderBottomColor: '#2c2c2e', // Cor da linha inferior escura
        paddingBottom: 10, // Espaçamento interno inferior
        marginHorizontal: 20, // Margem horizontal
    },
    
    // Estilo do container do formulário
    form: {
        width: '100%', // Ocupa 100% da largura
    },
    
    // Estilo dos campos de entrada
    input: {
        height: 50, // Altura fixa
        borderColor: '#2c2c2e', // Cor da borda escura
        borderWidth: 1, // Largura da borda
        borderRadius: 10, // Bordas arredondadas
        paddingHorizontal: 15, // Espaçamento interno horizontal
        marginBottom: 20, // Margem inferior
        fontSize: 17, // Tamanho da fonte
        backgroundColor: '#2c2c2e', // Fundo escuro
        color: '#fff', // Cor do texto branca
        fontFamily: 'System', // Fonte do sistema
    },
    
    // Estilo aplicado quando o input está em foco
    inputFocused: {
        borderColor: '#48484a', // Cor da borda mais clara quando em foco
        borderWidth: 2, // Borda mais grossa
    },
    
    // Estilo do botão
    button: {
        backgroundColor: '#2c2c2e', // Fundo escuro
        paddingVertical: 16, // Espaçamento vertical interno
        borderRadius: 10, // Bordas arredondadas
        alignItems: 'center', // Alinha conteúdo ao centro
        marginTop: 10, // Margem superior
        borderWidth: 1, // Largura da borda
        borderColor: '#48484a', // Cor da borda
    },
    
    // Estilo aplicado quando o botão está pressionado
    buttonPressed: {
        backgroundColor: '#48484a', // Fundo mais claro quando pressionado
        transform: [{ scale: 0.98 }], // Leve redução de escala para efeito de pressionado
    },
    
    // Estilo do texto do botão
    buttonText: {
        color: '#fff', // Cor do texto branca
        fontSize: 18, // Tamanho da fonte
        fontWeight: '500', // Peso da fonte
        fontFamily: 'System', // Fonte do sistema
    },
});