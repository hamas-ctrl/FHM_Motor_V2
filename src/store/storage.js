// Pembungkus localStorage yang aman (tidak error saat storage diblokir)
export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    /* abaikan jika penuh/diblokir */
  }
}

export function remove(key) {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    /* abaikan */
  }
}
