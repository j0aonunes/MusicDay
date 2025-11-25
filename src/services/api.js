const BASE_URL = 'https://api.deezer.com';

export async function getTopTracks() {
  try {
    const res = await fetch(`${BASE_URL}/chart/0/tracks`);
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error('getTopTracks error', err);
    return [];
  }
}

export async function searchMusic(query) {
  try {
    const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.error('searchMusic error', err);
    return [];
  }
}
