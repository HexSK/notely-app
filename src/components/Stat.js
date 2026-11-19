import { StyleSheet, View, Text } from "react-native";

export default function Stat({ icon, value, label, color }) {
    return (
        <View style={styles.stat}>
            <Text style={[styles.statIcon, { color }]}>{icon}</Text>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

export const styles = StyleSheet.create({
    stat: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    statIcon: {
        fontSize: 19,
        fontWeight: '800',
        lineHeight: 23,
    },
    statValue: {
        color: '#181B23',
        fontSize: 14,
        lineHeight: 18,
        fontWeight: '700',
        marginTop: 1,
    },
    statLabel: {
        color: '#7A8298',
        fontSize: 8,
        marginTop: 2,
    },
})