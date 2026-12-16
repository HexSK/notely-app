import { SafeAreaView, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import Stat from '../components/Stat';
import {useEffect, useState} from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {doc, getDoc} from 'firebase/firestore';
import { FIREBASE_AUTH, FIREBASE_DB } from '../utils/firebase';
import { Ionicons } from '@expo/vector-icons';

function getInitials(nameOrEmail = '') {
  const clean = nameOrEmail.trim();
  if (!clean) return '??';
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length-1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

const week = [
  { day: 'Po', height: 32 },
  { day: 'Ut', height: 53 },
  { day: 'St', height: 40 },
  { day: 'Št', height: 66 },
  { day: 'Pi', height: 47 },
  { day: 'So', height: 71, active: true },
  { day: 'Ne', height: 59 },
];

const badges = [
  { icon: '♕', label: 'Prvý krok', color: '#F6A900', background: '#FFF6D9' },
  { icon: ':3', label: '7 dní', color: '#4BAD29', background: '#EFF9E9' },
  { icon: '☆', label: '500 XP', color: '#4E6BFF', background: '#EEF1FF' },
  { icon: '♙', label: 'Premiant', color: '#9A59FF', background: '#F4EBFF' },
];

export default function ProfileScreen({ navigation }) {
  const [profile, setProfile] = useState(null);
  const [authEmail, setAuthEmail] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(FIREBASE_AUTH, async (user) => {
      if (!user) {
        setProfile(null);
        setAuthEmail('');
        return;
      }
      setAuthEmail(user.email || '');
      try {
        const snap = await getDoc(doc(FIREBASE_DB, 'users', user.uid));
        setProfile(snap.exists() ? snap.data() : null);
      } catch (e) {
        console.error('Failed to load profile: ', e);
      }
    });

    return unsub;
  }, []);

  const displayName = profile?.displayName || authEmail || 'Student';
  const initials = getInitials(profile?.displayName || authEmail);
  const streak = profile?.streak ?? 0;
  const totalXp = profile?.totalXP ?? 0;
  const level = profile?.level ?? 0;
  const weekXp = profile?.weekXP ?? 0;
  const createdDate = profile?.createdAt?.toDate ? profile.createdAt.toDate() : null;
  const formattedDate = createdDate ? createdDate.toLocaleDateString('sk-SK', { month: 'long', year: 'numeric' }) : 'dakedy urcite';

  const handleLogout = async ({ navigation }) => {
    try {
      await signOut(FIREBASE_AUTH);
    } catch (e) {
      console.error('Logout error: ', e);
    }
    navigation.navigate('WelcomeScreen');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.app}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
           <View style={styles.brand}>
                        <View style={styles.brandIcon}>
                            <Ionicons name="book-outline" size={21} color="#4F6BFF" />
                            <Text style={styles.brandSparkle}>✦</Text>
                        </View>
                        <Text style={styles.brandName}>Notely</Text>
                    </View>

          <View style={styles.profile}>
            <View style={styles.avatar}>
              <Text style={styles.avatarInitials}>{initials}</Text>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>12</Text>
              </View>
            </View>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.memberSince}>Študent od {formattedDate}</Text>
          </View>

          <View style={styles.statsCard}>
            <Stat icon="🔥" value={String(streak)} label="Streak" color="#FFB800" />
            <View style={styles.statDivider} />
            <Stat icon="ϟ" value={totalXp.toLocaleString('sk-SK')} label="Celkom XP" color="#4F6BFF" />
            <View style={styles.statDivider} />
            <Stat icon="◆" value={String(level)} label="Úroveň" color="#8752F5" />
          </View>

          <View style={styles.weekCard}>
            <View style={styles.weekHeading}>
              <Text style={styles.cardTitle}>Tento týždeň</Text>
              <View style={styles.growthPill}>
                <Text style={styles.growthText}>+18%</Text>
              </View>
            </View>
            <Text style={styles.weekXp}>{weekXp} XP získaných</Text>
            <View style={styles.chart}>
              {week.map(({ day, height, active }) => (
                <View key={day} style={styles.chartColumn}>
                  <View
                    style={[
                      styles.bar,
                      { height },
                      active && styles.activeBar,
                    ]}
                  />
                  <Text style={styles.dayLabel}>{day}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.badgesHeading}>
            <Text style={styles.sectionTitle}>Odznaky</Text>
            <Text style={styles.badgesCount}>4 z 12</Text>
          </View>
          <View style={styles.badgesCard}>
            {badges.map((badge) => (
              <View key={badge.label} style={styles.badge}>
                <View style={[styles.badgeIconWrap, { backgroundColor: badge.background }]}>
                  <Text style={[styles.badgeIcon, { color: badge.color }]}>{badge.icon}</Text>
                </View>
                <Text style={styles.badgeLabel}>{badge.label}</Text>
              </View>
            ))}
          </View>

          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutIcon}>⇥</Text>
            <Text style={styles.logoutText}>Odhlásiť</Text>
          </Pressable>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  app: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 22,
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
  profile: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#5874FF',
    borderColor: '#FFFFFF',
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#283A83',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.13,
    shadowRadius: 9,
    elevation: 3,
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '700',
  },
  levelBadge: {
    position: 'absolute',
    right: -2,
    bottom: -1,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFB900',
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelText: {
    color: '#614800',
    fontSize: 9,
    fontWeight: '700',
  },
  name: {
    color: '#151923',
    fontSize: 19,
    fontWeight: '500',
    letterSpacing: -0.3,
  },
  memberSince: {
    color: '#778099',
    fontSize: 10,
    marginTop: 5,
  },
  statsCard: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E1E5EF',
    paddingVertical: 11,
    marginBottom: 12,
  },
  statDivider: {
    width: 1,
    height: 58,
    backgroundColor: '#E5E8F0',
  },
  weekCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E1E5EF',
    paddingHorizontal: 14,
    paddingTop: 13,
    paddingBottom: 11,
    marginBottom: 17,
  },
  weekHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    color: '#202431',
    fontSize: 14,
    fontWeight: '500',
  },
  growthPill: {
    backgroundColor: '#EFFAE8',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  growthText: {
    color: '#4C9A2A',
    fontSize: 8,
    fontWeight: '700',
  },
  weekXp: {
    color: '#7A8298',
    fontSize: 8,
    marginTop: 8,
  },
  chart: {
    height: 94,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  chartColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '83%',
    maxWidth: 40,
    backgroundColor: '#E1E7FF',
    borderRadius: 5,
  },
  activeBar: {
    backgroundColor: '#4F6BFF',
  },
  dayLabel: {
    color: '#7A8298',
    fontSize: 8,
    marginTop: 5,
  },
  badgesHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  sectionTitle: {
    color: '#202431',
    fontSize: 15,
    fontWeight: '500',
  },
  badgesCount: {
    color: '#7A8298',
    fontSize: 10,
    fontWeight: '600',
  },
  badgesCard: {
    minHeight: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E1E5EF',
    paddingHorizontal: 5,
    paddingVertical: 10,
    marginBottom: 15,
  },
  badge: {
    flex: 1,
    alignItems: 'center',
  },
  badgeIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  badgeIcon: {
    fontSize: 24,
    fontWeight: '600',
  },
  badgeLabel: {
    color: '#293044',
    fontSize: 8,
    fontWeight: '600',
  },
  logoutButton: {
    height: 47,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFD4D2',
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  logoutIcon: {
    color: '#FF4549',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 8,
  },
  logoutText: {
    color: '#FF4549',
    fontSize: 13,
    fontWeight: '700',
  },
  bottomBar: {
    height: 66,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#E5E8EF',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
  },
  tab: {
    width: 76,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconWrap: {
    width: 62,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },
  selectedTabIconWrap: {
    backgroundColor: '#EEF1FF',
  },
  tabIcon: {
    color: '#8B95AB',
    fontSize: 22,
    lineHeight: 25,
    fontWeight: '600',
  },
  tabLabel: {
    color: '#8B95AB',
    fontSize: 9,
    fontWeight: '600',
    marginTop: 1,
  },
  selectedTabText: {
    color: '#4F6BFF',
  },
});