import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import BackButton from '../components/BackButton';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { signUpWithProfile } from "../services/userService";

function SignUpScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  async function signUp(email, password, confirmPassword, displayName){
    var email_submit = email.trim();
    if (password !== confirmPassword) {
      alert('Hesla sa nerovnaju');
      return;
    } else if (password.length < 8) {
      alert('Heslo musi byt dlhsie ako 8 znakov');
      return; 
    } else {
      var password_submit = password;
    }
    var displayName_submit = displayName.trim();

    try {
      await signUpWithProfile(email_submit, password_submit, displayName_submit);
      navigation.navigate('MainTabs');
    } catch (err) {
      console.error('Sign up error:', err.message);
    }
  }

  return (
    <View style={styles.container}>
      <BackButton navigation={navigation}/>
      <View style={styles.iconContainer}>
        <Ionicons name="school-outline" size={32} color="#3873ff" />
      </View>

      <Text style={styles.title}>Vytvor si účet</Text>
      <Text style={styles.subtitle}>Začni sa učiť zo svojich poznámok.</Text>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Meno</Text>
        <TextInput 
          placeholder="Tvoje meno" 
          placeholderTextColor="#999"
          style={styles.formInput} 
          value={displayName}
          onChangeText={(text) => setDisplayName(text)}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput 
          placeholder="student@email.sk" 
          placeholderTextColor="#999"
          style={styles.formInput} 
          value={email}
          onChangeText={(text) => setEmail(text)}
        />

        <Text style={styles.label}>Heslo</Text>
        <TextInput 
          placeholder="Aspoň 8 znakov" 
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.formInput} 
          value={password}
          onChangeText={(text) => setPassword(text)}
        />

        <Text style={styles.label}>Potvrdenie hesla</Text>
        <TextInput 
          placeholder="Zopakuj heslo" 
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.formInput} 
          value={confirmPassword}
          onChangeText={(text) => setConfirmPassword(text)}
        />
      </View>

      <Pressable style={styles.registerBtn} onPress={() => {console.log("registrovat sa"); signUp(email, password, confirmPassword, displayName)}}>
        <Text style={styles.registerBtnText}>Registrovať sa</Text>
      </Pressable>
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Už máš účet? </Text>
        <Pressable onPress={() => {console.log("prihlasit sa z signupu"); navigation.navigate('SignInScreen')}}>
          <Text style={styles.loginLinkText}>Prihlásiť sa</Text>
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
    paddingVertical: 40,
  },
  iconContainer: {
    backgroundColor: '#f0f4ff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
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
    marginBottom: 24,
  },
  formContainer: {
    width: '100%',
    marginBottom: 10,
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
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fff',
    marginBottom: 14,
  },
  registerBtn: {
    width: '100%',
    backgroundColor: '#3873ff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  registerBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  loginText: {
    color: '#666',
    fontSize: 14,
  },
  loginLinkText: {
    color: '#3873ff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default SignUpScreen;