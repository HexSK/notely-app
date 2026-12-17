import { Ionicons } from '@expo/vector-icons';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import courses from '../sample_data/courses.json';
import { getUserProfile } from '../services/userService';
import { FIREBASE_AUTH } from '../utils/firebase';

const courseProgress = [
    { completed: 8, total: 12, color: '#4F6BFF', icon: 'DNA', iconColor: '#4F6BFF', iconBackground: '#EEF1FF' },
    { completed: 3, total: 10, color: '#A05BFF', icon: 'SK', iconColor: '#A05BFF', iconBackground: '#F1E9FF' },
    { completed: 0, total: 8, color: '#20B890', icon: '€', iconColor: '#20B890', iconBackground: '#E4F8F3' },
];

function CourseCard({ course, progress, onPress }) {
    const percentage = Math.round((progress.completed / progress.total) * 100);

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Otvoriť kurz ${course.nazov_kurzu}`}
            style={({ pressed }) => [styles.courseCard, pressed && styles.pressed]}
            onPress={onPress}
        >
            <View style={[styles.courseIcon, { backgroundColor: progress.iconBackground }]}>
                <Text style={[styles.courseIconText, { color: progress.iconColor }]}>{progress.icon}</Text>
            </View>
            <View style={styles.courseDetails}>
                <View style={styles.courseTitleRow}>
                    <Text style={styles.courseTitle} numberOfLines={1}>{course.nazov_kurzu}</Text>
                    <Ionicons name="chevron-forward" size={18} color="#A8B1C2" />
                </View>
                <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${percentage}%`, backgroundColor: progress.color }]} />
                </View>
                <View style={styles.progressLabelRow}>
                    <Text style={styles.progressLabel}>{progress.completed} z {progress.total} lekcií</Text>
                    <Text style={[styles.progressPercentage, { color: progress.color }]}>{percentage}%</Text>
                </View>
            </View>
        </Pressable>
    );
}

export default function CoursesScreen() {
    const [displayName, setDisplayName] = useState('Student');

    useEffect(() => {
        let isMounted = true;

        const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, async (user) => {
            if (!user) {
                if (isMounted) setDisplayName('Student');
                return;
            }

            const fallbackName = user.displayName || user.email?.split('@')[0] || 'Student';

            if (isMounted) setDisplayName(fallbackName);

            try {
                const profile = await getUserProfile(user.uid);
                if (isMounted && profile?.displayName) {
                    setDisplayName(profile.displayName);
                }
            } catch (error) {
                console.error('Failed to load user profile: ', error);
            }
        });

        return () => {
            isMounted = false;
            unsubscribe();
        };
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.topBar}>
                    <View style={styles.brand}>
                        <View style={styles.brandIcon}>
                            <Ionicons name="book-outline" size={21} color="#4F6BFF" />
                            <Text style={styles.brandSparkle}>✦</Text>
                        </View>
                        <Text style={styles.brandName}>Notely</Text>
                    </View>
                    <View style={styles.badges}>
                        <View style={styles.streakBadge}>
                            <Ionicons name="flame" size={16} color="#D98900" />
                            <Text style={styles.streakText}>7</Text>
                        </View>
                        <View style={styles.xpBadge}>
                            <Ionicons name="flash" size={15} color="#4F6BFF" />
                            <Text style={styles.xpText}>1240</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.greeting}>
                    <View>
                        <Text style={styles.greetingSubtitle}>Dobré popoludnie,</Text>
                        <Text style={styles.greetingName}>{displayName}</Text>
                    </View>
                    <View style={styles.greetingFire}>
                        <Ionicons name="flame" size={28} color="#F59E00" />
                    </View>
                </View>

                <View style={styles.dailyGoal}>
                    <View style={styles.dailyGoalCopy}>
                        <Text style={styles.dailyGoalLabel}>DENNÝ CIEĽ</Text>
                        <Text style={styles.dailyGoalTitle}>Ešte 10 minút</Text>
                        <Text style={styles.dailyGoalDescription}>Pokračuj, ide ti to skvele!</Text>
                    </View>
                    <View style={styles.goalProgress}>
                        <Ionicons name="time-outline" size={22} color="#FFFFFF" />
                    </View>
                </View>

                <View style={styles.coursesSection}>
                    <View style={styles.sectionHeading}>
                        <Text style={styles.sectionTitle}>Moje kurzy</Text>
                        <Text style={styles.courseCount}>{courses.length} kurzy</Text>
                    </View>
                    <View style={styles.courseList}>
                        {courses.map((course, index) => (
                            <CourseCard
                                key={course.id_kurzu}
                                course={course}
                                progress={courseProgress[index]}
                                onPress={() => console.log('Selected course', course.id_kurzu)}
                            />
                        ))}
                    </View>
                </View>

                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Vytvoriť nový kurz"
                    style={({ pressed }) => [styles.newCourseButton, pressed && styles.pressed]}
                    onPress={() => console.log('Create a new course')}
                >
                    <Ionicons name="add" size={25} color="#FFFFFF" />
                    <Text style={styles.newCourseText}>Nový kurz</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F7F8FC',
    },
    content: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 24,
    },
    topBar: {
        minHeight: 40,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brand: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    brandIcon: {
        position: 'relative',
        marginRight: 6,
    },
    brandSparkle: {
        position: 'absolute',
        top: -7,
        right: -4,
        color: '#FFB800',
        fontSize: 11,
    },
    brandName: {
        color: '#4F6BFF',
        fontSize: 19,
        fontWeight: '700',
        letterSpacing: -0.5,
    },
    badges: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    streakBadge: {
        height: 30,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 9,
        marginRight: 7,
        borderRadius: 16,
        backgroundColor: '#FFF5D9',
    },
    streakText: {
        marginLeft: 4,
        color: '#B87500',
        fontSize: 12,
        fontWeight: '700',
    },
    xpBadge: {
        height: 30,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 9,
        borderRadius: 16,
        backgroundColor: '#EEF1FF',
    },
    xpText: {
        marginLeft: 4,
        color: '#4F6BFF',
        fontSize: 12,
        fontWeight: '700',
    },
    greeting: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 28,
    },
    greetingSubtitle: {
        color: '#71809B',
        fontSize: 13,
    },
    greetingName: {
        marginTop: 5,
        color: '#182033',
        fontSize: 23,
        fontWeight: '500',
    },
    greetingFire: {
        width: 43,
        height: 43,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        backgroundColor: '#FFF5D9',
    },
    dailyGoal: {
        minHeight: 89,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 18,
        paddingHorizontal: 16,
        borderRadius: 17,
        backgroundColor: '#5571F5',
    },
    dailyGoalCopy: {
        flex: 1,
    },
    dailyGoalLabel: {
        color: '#DDE4FF',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.8,
    },
    dailyGoalTitle: {
        marginTop: 5,
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    dailyGoalDescription: {
        marginTop: 4,
        color: '#E3E8FF',
        fontSize: 10,
        fontWeight: '600',
    },
    goalProgress: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 12,
        borderWidth: 4,
        borderColor: '#AAB9FF',
        borderRadius: 24,
    },
    coursesSection: {
        marginTop: 22,
    },
    sectionHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 11,
    },
    sectionTitle: {
        color: '#1C2436',
        fontSize: 16,
        fontWeight: '500',
    },
    courseCount: {
        color: '#71809B',
        fontSize: 11,
        fontWeight: '600',
    },
    courseList: {
        rowGap: 9,
    },
    courseCard: {
        minHeight: 75,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: '#E1E5EF',
        borderRadius: 15,
        backgroundColor: '#FFFFFF',
        shadowColor: '#24366F',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
        elevation: 1,
    },
    courseIcon: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        borderRadius: 13,
    },
    courseIconText: {
        fontSize: 11,
        fontWeight: '800',
    },
    courseDetails: {
        flex: 1,
    },
    courseTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    courseTitle: {
        flex: 1,
        marginRight: 8,
        color: '#1C2436',
        fontSize: 12,
        fontWeight: '700',
    },
    progressTrack: {
        height: 6,
        overflow: 'hidden',
        marginTop: 9,
        borderRadius: 4,
        backgroundColor: '#E8ECF2',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    progressLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5,
    },
    progressLabel: {
        color: '#7C879B',
        fontSize: 8,
    },
    progressPercentage: {
        fontSize: 8,
        fontWeight: '700',
    },
    newCourseButton: {
        height: 51,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 13,
        borderRadius: 12,
        backgroundColor: '#4F6BFF',
        shadowColor: '#3452D3',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 0,
        elevation: 3,
    },
    newCourseText: {
        marginLeft: 7,
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    pressed: {
        opacity: 0.84,
    },
});
