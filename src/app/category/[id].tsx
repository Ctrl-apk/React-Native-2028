import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

type CategoryFetchState = {
  forId: string;
  category?: Category;
  products: Product[];
  error: string;
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const categoryId = Array.isArray(id) ? id[0] : id;

  const [fetchState, setFetchState] = useState<CategoryFetchState | null>(null);

  useEffect(() => {
    if (!supabase || !categoryId) return;

    const client = supabase;
    const targetId = categoryId;
    let active = true;

    async function load() {
      const [categoryResult, productResult] = await Promise.all([
        client
          .from('category')
          .select('id,name,image')
          .eq('id', targetId)
          .maybeSingle(),
        client
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', targetId)
          .order('id'),
      ]);

      if (!active) return;

      if (categoryResult.error) {
        setFetchState({
          forId: targetId,
          products: [],
          error: `Category: ${categoryResult.error.message}`,
        });
      } else if (productResult.error) {
        setFetchState({
          forId: targetId,
          products: [],
          error: `Products: ${productResult.error.message}`,
        });
      } else {
        const row = categoryResult.data;
        setFetchState({
          forId: targetId,
          category: row ? { ...row, id: String(row.id) } : undefined,
          products: (productResult.data ?? []).map((item) => ({
            ...item,
            id: String(item.id),
            category_id: String(item.category_id),
            price: Number(item.price),
          })),
          error: '',
        });
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [categoryId]);

  const isCurrentResult =
    fetchState !== null && categoryId !== undefined && fetchState.forId === categoryId;
  const loading = Boolean(supabase && categoryId) && !isCurrentResult;
  const error = !supabase
    ? 'Supabase is not configured. Check your .env file.'
    : isCurrentResult
      ? fetchState.error
      : '';
  const category = isCurrentResult ? fetchState.category : undefined;
  const categoryProducts = isCurrentResult ? fetchState.products : [];

  // Pad only the UI grid when there is a non-zero odd count of products.
  const gridItems: { key: string; product: Product | null }[] =
    categoryProducts.map((product) => ({
      key: `product-${product.id}`,
      product,
    }));

  if (gridItems.length % 2 !== 0) {
    gridItems.push({ key: 'empty-column', product: null });
  }

  const handleAdd = (product: Product) => {
    Alert.alert(
      'Coming soon',
      `Cart functionality for ${product.name} is coming next!`
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {loading ? (
        <View style={styles.centerState}>
          <Text style={styles.stateText}>Loading products...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerState}>
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        </View>
      ) : category ? (
        <FlatList
          data={gridItems}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.heading}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'product' : 'products'} available
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              {item.product && (
                <ProductCard product={item.product} onAdd={handleAdd} />
              )}
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.stateText}>
                No products are listed in this campus category yet.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.centerState}>
          <Text style={styles.heading}>Category not found</Text>
          <Text style={styles.description}>
            No category exists with ID: {categoryId ?? 'unknown'}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 18,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    color: '#64748B',
    textAlign: 'left',
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  productWrapper: {
    flex: 1,
    minWidth: 0,
  },
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  stateText: {
    color: '#475569',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 24,
    marginTop: 12,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    padding: 16,
    width: '100%',
  },
  errorText: {
    color: '#991B1B',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
