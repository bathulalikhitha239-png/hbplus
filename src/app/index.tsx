import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { Profile, useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { s } from '../lib/styles';

export default function Dashboard() {
  const { user, logout, error } = useAuth();
  const [members, setMembers] = useState<Profile[]>([]);
  const [listError, setListError] = useState('');
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (!isAdmin) return;
    getDocs(collection(db, 'users'))
      .then((q) => setMembers(q.docs.map((d) => d.data() as Profile)))
      .catch(() => setListError('Could not load members. Reload to try again.'));
  }, [isAdmin]);

  if (!user) return null;
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <View style={s.card}>
        <Text style={s.title}>Welcome, {user.name}</Text>
        <Text style={s.text}>{user.email}{'\n'}Role: {isAdmin ? 'Admin' : 'User'}</Text>
        {isAdmin && <Text style={s.title}>Members</Text>}
        {members.map((m) => (
          <View key={m.uid} style={s.row}>
            <Text style={s.text}>{m.name} ({m.role}){'\n'}{m.email}</Text>
          </View>
        ))}
        {!!(listError || error) && <Text style={s.error}>{listError || error}</Text>}
        <Pressable style={s.button} onPress={logout} accessibilityRole="button">
          <Text style={s.buttonText}>Log out</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
