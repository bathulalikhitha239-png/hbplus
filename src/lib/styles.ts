import { StyleSheet } from 'react-native';

export const c = { ink: '#14352B', bg: '#EEF4F1', card: '#FFFFFF', muted: '#52675F', accent: '#0F7A5A', error: '#A12622', errorBg: '#FDECEB' };

export const s = StyleSheet.create({
  screen: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: c.bg },
  card: { width: '100%', maxWidth: 440, backgroundColor: c.card, borderRadius: 16, padding: 28, gap: 14 },
  title: { fontSize: 28, fontWeight: '700', color: c.ink },
  text: { fontSize: 15, lineHeight: 22, color: c.muted },
  button: { backgroundColor: c.accent, borderRadius: 10, padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  error: { backgroundColor: c.errorBg, color: c.error, borderRadius: 8, padding: 12, lineHeight: 20 },
  row: { borderTopWidth: 1, borderColor: c.bg, paddingTop: 12 },
});
