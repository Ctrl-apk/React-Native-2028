import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import CategoryCard from '@/components/CategoryCard';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState(
    supabase ? '' : 'Supabase is not configured. Check your .env file.'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    supabase
      .from('category')
      .select('id,name,image')
      .order('id')
      .then(({ data, error: fetchError }) => {
        if (!active) return;
        if (fetchError) {
          setError(fetchError.message);
        } else {
          setCategoryList(
            (data ?? []).map((item) => ({
              ...item,
              id: String(item.id),
            }))
          );
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* CAMPUSSTORE HEADER */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandContainer}>
            <Text style={styles.brand}>CAMPUSSTORE</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.campusBadge}>
            <Text style={styles.campusBadgeIcon}>🎓</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationTitle}>Academic Block • Hostel Hub</Text>
            <Text style={styles.address}>
              Central Campus Store, Ground Floor
            </Text>
          </View>
        </View>
      </View>

      {/* CONTROLLED SEARCH BAR */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, pens, snacks, bottles..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          {searchQuery.length > 0 && (
            <Pressable
              onPress={clearSearch}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: {searchQuery}
          </Text>
        )}
      </View>

      {/* SCROLLABLE CATEGORY CATALOGUE */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Browse stationery, snacks, study gear, bottles, and room essentials
            available across campus.
          </Text>

          {loading && (
            <View style={styles.statusCard}>
              <Text style={styles.statusText}>Loading categories...</Text>
            </View>
          )}

          {!loading && !!error && (
            <View style={styles.errorCard}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {!loading && !error && categoryList.length === 0 && (
            <View style={styles.statusCard}>
              <Text style={styles.statusText}>
                No campus categories available right now.
              </Text>
            </View>
          )}

          {!loading && !error && categoryList.length > 0 && (
            <View style={styles.categoryGrid}>
              {categoryList.map((category) => (
                <View key={category.id} style={styles.categoryWrapper}>
                  <CategoryCard
                    category={category}
                    onPress={handleCategoryPress}
                  />
                </View>
              ))}
            </View>
          )}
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
  header: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 22,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandContainer: {
    flex: 1,
  },
  brand: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: '#FBBF24',
  },
  tagline: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 4,
  },
  campusBadge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  campusBadgeIcon: {
    fontSize: 22,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#1E40AF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  locationIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  locationDetails: {
    flex: 1,
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  address: {
    fontSize: 12,
    color: '#DBEAFE',
    marginTop: 2,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 8,
    marginLeft: 4,
  },
  clearText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#64748B',
  },
  searchPreview: {
    fontSize: 14,
    color: '#1E3A8A',
    fontWeight: '600',
    marginTop: 10,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  categorySection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionIntro: {
    fontSize: 14,
    color: '#475569',
    marginTop: 6,
    marginBottom: 18,
    lineHeight: 20,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 18,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    padding: 16,
  },
  errorText: {
    fontSize: 14,
    color: '#991B1B',
    lineHeight: 20,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 18,
  },
  categoryWrapper: {
    width: '33.3333%',
    paddingHorizontal: 6,
  },
});
