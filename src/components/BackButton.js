import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

export default function BackButton({ navigation }){
    return(
        <Pressable 
            style={styles.backBtn} 
            onPress={() => {
                console.log("back button pressed"); 
                navigation.goBack();
            }}
        >
            <Ionicons name="arrow-back-outline" size={24} color="#3873ff" />
        </Pressable>
    );
}

export const styles = StyleSheet.create({
    backBtn: {
        width: 48,
        height: 48,
        backgroundColor: "#f1f5f9",
        borderRadius: 12,
        position: 'absolute',
        top: 32,
        left: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    }
});