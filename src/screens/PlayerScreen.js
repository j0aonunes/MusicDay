import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';

export default function PlayerScreen({ route }) {
  const { music } = route.params;
  const sound = useRef(new Audio.Sound());
  const [status, setStatus] = useState({});
  const cover = music.album?.cover_big || music.album?.cover || null;

  useEffect(() => {
    (async () => {
      try {
        await Audio.setAudioModeAsync({
          staysActiveInBackground: false,
          playsInSilentModeIOS: true,
        });
        await sound.current.loadAsync({ uri: music.preview }, {}, true);
        sound.current.setOnPlaybackStatusUpdate(s => setStatus(s || {}));
      } catch (err) {
        console.error('load sound error', err);
      }
    })();

    return () => {
      (async () => {
        try {
          await sound.current.unloadAsync();
        } catch {}
      })();
    };
  }, [music]);

  async function togglePlay() {
    try {
      if (status.isLoaded && status.isPlaying) {
        await sound.current.pauseAsync();
      } else {
        await sound.current.playAsync();
      }
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <View style={styles.container}>
      <Image source={ cover ? { uri: cover } : { uri: 'file:///mnt/data/d019e9f1-d19a-428f-865d-1e07fdabc2c9.png' } } style={styles.cover} />
      <Text style={styles.title}>{music.title}</Text>
      <Text style={styles.artist}>{music.artist?.name}</Text>

      <TouchableOpacity style={styles.playBtn} onPress={togglePlay}>
        <Text style={styles.playText}>{status.isPlaying ? 'Pausar' : 'Tocar'}</Text>
      </TouchableOpacity>

      <Text style={styles.timeText}>
        {status.positionMillis ? `Tempo: ${(status.positionMillis/1000).toFixed(1)}s` : ''}
      </Text>

      <Text style={styles.hint}>Prévia automática de 30s (se disponível).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: '#071021', alignItems: 'center', padding: 20 },
  cover: { width: 300, height: 300, borderRadius: 12, marginBottom: 16 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700', textAlign: 'center' },
  artist: { color: '#9aa4b2', marginTop: 6 },
  playBtn: { marginTop: 22, backgroundColor: '#1f9d8f', paddingVertical: 12, paddingHorizontal: 26, borderRadius: 10 },
  playText: { color: '#fff', fontWeight: '700' },
  timeText: { color: '#89a0ad', marginTop: 12 },
  hint: { color: '#6f7b85', marginTop: 8 }
});
