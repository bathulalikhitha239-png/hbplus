import { Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { c, s } from '../lib/styles';

function Routes() {
  const { user, loading } = useAuth();
  if (loading) return <View style={s.screen}><ActivityIndicator size="large" color={c.accent} /></View>;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  return <AuthProvider><Routes /></AuthProvider>;
}
