import { Pressable, ScrollView, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { DOMAIN } from '../lib/domain';
import { s } from '../lib/styles';

export default function Login() {
  const { login, error } = useAuth();
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <View style={s.card}>
        <Text style={s.title}>HB+ Portal</Text>
        <Text style={s.text}>Sign in with your @{DOMAIN} Google account.</Text>
        {!!error && <Text style={s.error} accessibilityRole="alert">{error}</Text>}
        <Pressable style={s.button} onPress={login} accessibilityRole="button">
          <Text style={s.buttonText}>Login with Google</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
