import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { searchMusic } from '../services/api';
import MusicCard from '../components/MusicCard';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    const data = await searchMusic(query);
    setResults(data);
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
      <Text style={styles.title}>Pesquisar músicas</Text>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Artista ou título"
          placeholderTextColor="#6f7b85"
          value={query}
          onChangeText={setQuery}
        />
        <Button title="OK" onPress={handleSearch} color="#1f9d8f" />
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        refreshing={loading}
        onRefresh={handleSearch}
        renderItem={({ item }) => <MusicCard item={item} onPress={goToDetails} onPlay={openPlayer} />}
        ListEmptyComponent={<Text style={{ color: '#9aa4b2', textAlign: 'center', marginTop: 20 }}>Sem resultados</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: '#071021', padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#fff', marginBottom: 12 },
  row: { flexDirection: 'row', marginBottom: 12 },
  input: { flex:1, borderWidth:1, borderColor: '#12202b', backgroundColor: '#09121a', color: '#fff', paddingHorizontal: 12, borderRadius: 8, marginRight: 8 }
});
