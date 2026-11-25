import { View, Text, Pressable, StyleSheet } from "react-native";

export default function CourseScreen({ navigation }, course_id) {
    return(
        <View>
            <Text>{course_id?.toString() || "course screen"}</Text>
        </View>
    );
}

export const styles=StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 40
    }
})