import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.description}>
          Browse the available campus essentials categories.
        </Text>
        {categories.map((category) => (
          <View key={category.id} style={styles.categoryRow}>
            <Text style={styles.categoryName}>{category.name}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#18181B',
  },
  description: {
    marginTop: 8,
    marginBottom: 20,
    color: '#52525B',
  },
  categoryRow: {
    backgroundColor: '#FEF9C3',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  categoryName: {
    color: '#18181B',
    fontWeight: '600',
  },
});
