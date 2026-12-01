import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { destinations } from '../data/destinations';

export default function SearchResultScreen({ route, navigation }) {
  const { query } = route.params || { query: '' };

  const results = destinations.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={
          <Text style={styles.resultHeader}>
            Hasil untuk "{query}" ({results.length})
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Destinasi tidak ditemukan. Coba kata kunci lain.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { destination: item })}
          >
            <Image source={{ uri: item.image }} style={styles.thumb} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.location}>{item.location}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  resultHeader: { fontSize: 16, fontWeight: 'bold', color: '#2d3436', marginBottom: 14 },
  emptyText: { color: '#636e72', textAlign: 'center', marginTop: 40, fontSize: 15 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
  },
  thumb: { width: 75, height: 75, borderRadius: 8, backgroundColor: '#dfe6e9' },
  name: { fontSize: 16, fontWeight: 'bold', color: '#2d3436' },
  location: { fontSize: 13, color: '#636e72', marginTop: 2 },
  price: { fontSize: 14, fontWeight: 'bold', color: '#00b894', marginTop: 4 },
});