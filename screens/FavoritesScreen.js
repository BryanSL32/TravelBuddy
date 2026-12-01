import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function FavoritesScreen({ favorites, toggleFavorite, navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={
          <Text style={styles.headerTitle}>My Favorites ({favorites.length})</Text>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="heart-outline" size={48} color="#b2bec3" />
            <Text style={styles.emptyText}>Belum ada destinasi favorit.</Text>
            <Text style={styles.emptySub}>Buka detail destinasi lalu tekan "Add to Favorites".</Text>
          </View>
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
            <TouchableOpacity onPress={() => toggleFavorite(item)} style={{ padding: 6 }}>
              <Ionicons name="trash-outline" size={22} color="#d63031" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#2d3436', marginBottom: 16 },
  emptyBox: { alignItems: 'center', marginTop: 60 },
  emptyText: { fontSize: 16, fontWeight: 'bold', color: '#636e72', marginTop: 12 },
  emptySub: { fontSize: 13, color: '#b2bec3', marginTop: 4, textAlign: 'center' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
  },
  thumb: { width: 70, height: 70, borderRadius: 8, backgroundColor: '#dfe6e9' },
  name: { fontSize: 16, fontWeight: 'bold', color: '#2d3436' },
  location: { fontSize: 13, color: '#636e72', marginTop: 2 },
  price: { fontSize: 14, fontWeight: 'bold', color: '#00b894', marginTop: 4 },
});