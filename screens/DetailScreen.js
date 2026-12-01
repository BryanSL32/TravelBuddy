import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function DetailScreen({ route, favorites, toggleFavorite }) {
  const { destination } = route.params;
  const isFavorite = favorites.some((item) => item.id === destination.id);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: destination.image }} style={styles.heroImage} />

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{destination.name}</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#00b894" />
                <Text style={styles.location}>{destination.location}</Text>
              </View>
            </View>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={16} color="#f39c12" />
              <Text style={styles.rating}>{destination.rating}</Text>
            </View>
          </View>

          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Harga Paket Wisata</Text>
            <Text style={styles.priceValue}>{destination.price}</Text>
          </View>

          <Text style={styles.sectionTitle}>Tentang Destinasi</Text>
          <Text style={styles.description}>{destination.description}</Text>

          <TouchableOpacity
            onPress={() => toggleFavorite(destination)}
            activeOpacity={0.8}
            style={[
              styles.favButton,
              { backgroundColor: isFavorite ? '#d63031' : '#00b894' },
            ]}
          >
            <Ionicons
              name={isFavorite ? 'heart-dislike' : 'heart'}
              size={20}
              color="#fff"
            />
            <Text style={styles.favButtonText}>
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  heroImage: { width: '100%', height: 260, backgroundColor: '#dfe6e9' },
  content: { padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2d3436' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  location: { fontSize: 14, color: '#636e72', marginLeft: 4 },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff9e6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  rating: { fontSize: 15, fontWeight: 'bold', color: '#f39c12', marginLeft: 4 },
  priceCard: {
    backgroundColor: '#e8f8f5',
    padding: 14,
    borderRadius: 12,
    marginVertical: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: { fontSize: 14, color: '#2d3436' },
  priceValue: { fontSize: 18, fontWeight: 'bold', color: '#00b894' },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#2d3436', marginBottom: 8 },
  description: { fontSize: 15, color: '#636e72', lineHeight: 23, marginBottom: 24 },
  favButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
  },
  favButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
});