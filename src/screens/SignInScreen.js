import { StyleSheet, Text, View, TextInput, Pressable} from 'react-native';

function SignInScreen(){
  return(
    <View style={styles.container}>
      <Text>Vitaj späť!</Text>
      <Text>Pokračuj tam, kde si skončil.</Text>
      <TextInput placeholder="student@email.sk" style={styles.formInput}/>
      <TextInput placeholder="Aspoň 8 znakov" style={styles.formInput}/>
      <Pressable style={styles.forgotPassword}><Text>Zabudol si heslo?</Text></Pressable>
      <Pressable style={styles.loginBtn}><Text>Prihlásiť sa</Text></Pressable>
      <Pressable style={styles.registerLink}><Text>Ešte nemáš účet?</Text><Text>Registrovať sa</Text></Pressable>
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
    forgotPassword: {},
    loginBtn: {},
    registerLink: {}
});

export default SignInScreen;