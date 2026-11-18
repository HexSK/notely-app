import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function SignInScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="person-outline" size={32} color="#3873ff" />
      </View>

      <Text style={styles.title}>Vitaj späť!</Text>
      <Text style={styles.subtitle}>Pokračuj tam, kde si skončil.</Text>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput 
          placeholder="student@email.sk" 
          placeholderTextColor="#999"
          style={styles.formInput} 
        />

        <Text style={styles.label}>Heslo</Text>
        <TextInput 
          placeholder="Aspoň 8 znakov" 
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.formInput} 
        />

        <Pressable style={styles.forgotPassword} onPress={() => {console.log("zabudnute heslo"); navigation.navigate('HomeScreen')}}>
          <Text style={styles.forgotPasswordText}>Zabudol si heslo?</Text>
        </Pressable>
      </View>

      <Pressable style={styles.loginBtn} onPress={() => {console.log("prihlasenie"); navigation.navigate('HomeScreen')}}>
        <Text style={styles.loginBtnText}>Prihlásiť</Text>
      </Pressable>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Ešte nemáš účet? </Text>
        <Pressable onPress={() => {console.log("registracia z signinscreenu"); navigation.navigate('SignUpScreen')} }>
          <Text style={styles.registerLinkText}>Registrovať sa</Text>
        </Pressable>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    backgroundColor: '#f0f4ff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    marginBottom: 30,
  },
  formContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  formInput: {
    borderWidth: 1,
    borderColor: '#e1e4ed',
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  forgotPasswordText: {
    color: '#3873ff',
    fontWeight: '600',
    fontSize: 14,
  },
  loginBtn: {
    width: '100%',
    backgroundColor: '#3873ff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  registerText: {
    color: '#666',
    fontSize: 14,
  },
  registerLinkText: {
    color: '#3873ff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default SignInScreen;