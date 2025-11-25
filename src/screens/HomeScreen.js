import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { getTopTracks } from '../services/api';
import MusicCard from '../components/MusicCard';

export default function HomeScreen({ navigation }) {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTop();
  }, []);

  async function loadTop() {
    setLoading(true);
    const data = await getTopTracks();
    // Filtrar / priorizar worship: como a API geral é global, podemos priorizar por artistas gospel conhecidos
    // Como não há endpoint gospel no Deezer direto aqui, vamos misturar: manter top + depois você pode buscar artistas específicos
    setTracks(data);
    setLoading(false);
  }

  function goToDetails(item) {
    navigation.navigate('MusicDetails', { music: item });
  }

  function openPlayer(item) {
    navigation.navigate('Player', { music: item });
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MusicDay — as mais tocadas</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Search')} style={styles.searchBtn}>
          <Text style={styles.searchText}>Pesquisar</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator size="large" color="#1f9d8f" style={{ marginTop: 40 }} /> : (
        <FlatList
          data={tracks}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <MusicCard item={item} onPress={goToDetails} onPlay={openPlayer} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={<Text style={{ color: '#9aa4b2', textAlign: 'center', marginTop: 20 }}>Nenhuma música encontrada.</Text>}
        />
      )}

      <View style={styles.footerNote}>
        <Image source={{ uri: 'file:///mnt/data/d019e9f1-d19a-428f-865d-1e07fdabc2c9.png' }} style={styles.logo} />
        <Text style={styles.footerText}>Playlist mista — moderno + clássico</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: '#071021', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700', color: '#fff' },
  searchBtn: { backgroundColor: '#1f9d8f', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  searchText: { color: '#fff', fontWeight: '600' },
  footerNote: { alignItems: 'center', marginTop: 16 },
  logo: { width: 60, height: 60, borderRadius: 8, marginBottom: 6 },
  footerText: { color: '#8897a6' }
});
