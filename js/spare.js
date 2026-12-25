// A spare copy of the exhibition file, for when Google Drive can't be reached (it sometimes blocks a
// network for a while): the one this browser saw last, or exhibition-spare.json from this site,
// whichever is newer.
const KEY = 've-spare';

export function keepSpare(data) {
  if (!Array.isArray(data?.rooms)) return;
  try { localStorage.setItem(KEY, JSON.stringify({ saved: new Date().toISOString(), data })); } catch { /* private mode or full */ }
}

export async function readSpare() {
  let own = null, site = null;
  try { own = JSON.parse(localStorage.getItem(KEY)); } catch { /* none */ }
  try {
    const response = await fetch('exhibition-spare.json', { cache: 'no-cache' });
    if (response.ok) site = await response.json();
  } catch { /* offline */ }
  const [best] = [own, site].filter(spare => Array.isArray(spare?.data?.rooms)).sort((a, b) => String(b.saved).localeCompare(String(a.saved)));
  return best?.data || null;
}
