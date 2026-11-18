import { StyleSheet, Text, View, Pressable, Image } from 'react-native';

export default function WelcomeScreen({ navigation }){
    return(
        <View style={styles.container}>
            <View style={styles.topSection}>
                <View style={styles.logoview}>
                    <Image 
                      style={styles.logo}
                      source={{
                        uri: 'https://placehold.co/256x256.png'
                      }}
                    />
                    <Text style={styles.brandTitle}>📖 Notely</Text>
                </View>
                <Text style={styles.headline}>Z poznámok kurz za minútu</Text>
                <Text style={styles.subtext}>Premeň svoje PDF poznámky na hravé lekcie a kvízy.</Text>
            </View>

            <View style={styles.authBtns}>
                <Pressable style={styles.loginBtn} onPress={() => {console.log("login sa z welcomu;");navigation.navigate('SignInScreen')}}>
                    <Text style={styles.loginBtnText}>Prihlásiť sa</Text>
                </Pressable>
                
                <Pressable style={styles.registerBtn} onPress={() => {console.log("registrovat sa z welcomu;");navigation.navigate('SignUpScreen')}}>
                    <Text style={styles.registerBtnText}>Registrovať sa</Text>
                </Pressable>
            </View>

            <View style={styles.bottomThing}>
                <Image 
                  style={styles.bottomPfps}
                  source={{
                    uri: 'https://placehold.co/64x32.png'
                  }}
                />
                <Text style={styles.bottomThingText}>Učí sa s nami už 2 000+ študentov</Text>
            </View>
        </View>
    );
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "space-between",
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    topSection: {
        alignItems: 'center',
        marginTop: 20,
    },
    logoview: {
        alignItems: 'center',
        marginBottom: 20,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 20,
        marginBottom: 12,
    },
    brandTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#3873ff',
    },
    headline: {
        fontSize: 26,
        fontWeight: '800',
        color: '#0f172a',
        textAlign: 'center',
        marginBottom: 10,
        marginHorizontal: '10%'
    },
    subtext: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        paddingHorizontal: 20,
        lineHeight: 20,
        marginHorizontal: '9%'
    },
    authBtns: {
        width: '100%',
        marginTop: '90%'
    },
    registerBtn: {
        width: '100%',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 14,
        alignItems: 'center',
        borderColor: '#e2e8f0',
        borderWidth: 1.5,
        borderBottomWidth: 4,
    },
    registerBtnText: {
        color: "#3873ff",
        fontSize: 16,
        fontWeight: 'bold',  
    },
    loginBtn: {
        width: '100%',
        backgroundColor: '#3873ff',
        padding: 16,
        borderRadius: 14,
        alignItems: 'center',
        marginBottom: 12,
        borderColor: "#2557d0",
        borderWidth: 1.5,
        borderBottomWidth: 4,
    },
    loginBtnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    bottomThing: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomPfps: {
        width: 64,
        height: 28,
        marginRight: 8,
        resizeMode: 'contain',
    },
    bottomThingText: {
        color: "#94a3b8",
        fontSize: 12,
        fontWeight: '600',
    },
});