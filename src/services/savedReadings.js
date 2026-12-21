const KEY = "astroguide_saved_readings";

export function getSavedReadings() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveReading(reading) {
  const entry = {
    id: Date.now(),
    savedAt: new Date().toISOString(),
    ...reading,
  };

  localStorage.setItem(KEY, JSON.stringify([entry, ...getSavedReadings()]));
  return entry;
}

export function deleteReading(id) {
  const remaining = getSavedReadings().filter((r) => r.id !== id);
  localStorage.setItem(KEY, JSON.stringify(remaining));
}

export function clearReadings() {
  localStorage.removeItem(KEY);
}