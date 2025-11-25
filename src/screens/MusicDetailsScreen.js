import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function MusicDetailsScreen({ route, navigation }) {
  const { music } = route.params;
  const cover = music.album?.cover_big || music.album?.cover || null;

  return (
    <View style={styles.container}>
      <Image source={ cover ? { uri: cover } : { uri: 'file:///mnt/data/d019e9f1-d19a-428f-865d-1e07fdabc2c9.png' } } style={styles.cover} />
      <Text style={styles.title}>{music.title}</Text>
      <Text style={styles.artist}>{music.artist?.name}</Text>

      <Text style={styles.info}>Duração: {music.duration ? `${music.duration}s` : '—'}</Text>
      <Text style={styles.info}>Album: {music.album?.title || '—'}</Text>

      <TouchableOpacity style={styles.playBtn} onPress={() => navigation.navigate('Player', { music })}>
        <Text style={styles.playText}>Ouvir prévia</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: '#071021', alignItems: 'center', padding: 20 },
  cover: { width: 300, height: 300, borderRadius: 12, marginBottom: 16 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700', textAlign: 'center' },
  artist: { color: '#9aa4b2', fontSize: 16, marginTop: 6 },
  info: { color: '#89a0ad', marginTop: 8 },
  playBtn: { marginTop: 20, backgroundColor: '#1f9d8f', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 10 },
  playText: { color: '#fff', fontWeight: '700' }
});
