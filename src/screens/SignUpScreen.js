import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

function SignUpScreen(){
  return(
    <View style={styles.container}>
      <Text>Vitaj späť!</Text>
      <Text>Pokračuj tam, kde si skončil.</Text>
      <TextInput placeholder="Tvoje meno" style={styles.formInput}/>
      <TextInput placeholder="student@email.sk" style={styles.formInput}/>
      <TextInput placeholder="Aspoň 8 znakov" style={styles.formInput}/>
      <TextInput placeholder="Zopakuj heslo" style={styles.formInput}/>
      <Pressable style={styles.registerBtn}><Text>Prihlásiť sa</Text></Pressable>
      <Pressable style={styles.loginLink}><Text>Už máš účet?</Text><Text>Registrovať sa</Text></Pressable>
    </View>
  );
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    formInput: {
        borderWidth: 1,
        borderColor: "#1f1f1f",
        borderRadius: 3,
        margin: 10,
    },
    registerBtn: {},
    loginLink: {}
})

export default SignUpScreen;