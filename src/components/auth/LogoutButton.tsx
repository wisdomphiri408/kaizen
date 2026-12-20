import { LogOut } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { supabase } from '../../../lib/supabase';

export function LogoutButton({
  size = 22,
  color = '#ef4444',
}: {
  size?: number;
  color?: string;
}) {
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    if (loading) return;
    setLoading(true);

    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        Alert.alert('Logout Error', error.message);
      }
    } catch (err: any) {
      Alert.alert('Logout Error', err.message || 'Failed to sign out');
    } finally {
      setLoading(false);
    }
  }

  return (
    <TouchableOpacity
      onPress={handleLogout}
      disabled={loading}
      className="p-2 rounded-full active:bg-black/5"
      accessibilityLabel="Log out"
    >
      {loading ? (
        <ActivityIndicator size="small" color={color} />
      ) : (
        <LogOut size={size} color={color} />
      )}
    </TouchableOpacity>
  );
}
