/* #496 a list of nav ids kept in PREF: seen places, and new ones still saying why. */
const navList = key => { try { return JSON.parse(PREF.get(key, "[]")) || []; } catch { return []; } };
