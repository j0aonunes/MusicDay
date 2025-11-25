import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function MusicCard({ item, onPress }) {

  const cover = item.album?.cover || item.cover || null;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)}>
      <Image 
        source={ cover ? { uri: cover } : require('../../assets/icon.png') }
        style={styles.cover}
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>
          {item.artist?.name || "Artista desconhecido"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 10,
    marginVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
  },
  cover: {
    width: 70,
    height: 70,
    borderRadius: 8,
    backgroundColor: '#ddd'
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  artist: {
    fontSize: 14,
    color: '#666'
  }
})
