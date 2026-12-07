import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>CAMPUSSTORE GUIDE</Text>
          <Text style={styles.heroTitle}>Your Campus Essentials Hub</Text>
          <Text style={styles.heroSubtitle}>
            Browse stationery, late-night snacks, study gear, bottles, and
            hostel room essentials directly from the live campus catalogue.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Store Location & Hours</Text>
          <Text style={styles.cardText}>
            Central Campus Store, Academic Block Ground Floor
          </Text>
          <Text style={styles.cardMuted}>
            Open Monday–Saturday, 8:00 AM – 9:30 PM
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>What You Can Browse</Text>
          <Text style={styles.cardText}>
            • Stationery & Lab Notebooks{'\n'}
            • Campus Snacks & Quick Bites{'\n'}
            • Study Gear & Desk Organizers{'\n'}
            • Insulated Bottles & Sippers{'\n'}
            • Hostel & Room Essentials{'\n'}
            • Everyday Tech Accessories
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Read-Only Live Catalogue</Text>
          <Text style={styles.cardText}>
            Categories and products update automatically from Supabase. Cart
            checkout is planned for the next milestone.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 36,
    gap: 16,
  },
  heroCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 18,
    padding: 20,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#FBBF24',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 6,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#DBEAFE',
    marginTop: 8,
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
  },
  cardMuted: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },
});
