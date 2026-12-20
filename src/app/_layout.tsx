import type { Session } from '@supabase/supabase-js';
import { NavigationBar } from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';

import { AuthProvider, useAuth } from '@/context/AuthContext';
import '../../global.css';
import { supabase } from '../../lib/supabase';
import { getLocalProfile, initializeDatabase } from '../lib/database';

SplashScreen.preventAutoHideAsync();

function AppNavigator() {
  const db = useSQLiteContext();

  const [isReady, setIsReady] = useState(false);

    const {
    session,
    setSession,
    hasLocalProfile,
    setHasLocalProfile,
  } = useAuth();

  useEffect(() => {
    let isMounted = true;

    async function checkUser(currentSession: Session | null) {
      if (!currentSession) {
        setSession(null);
        setHasLocalProfile(false);
        return;
      }

      try {
        const profile = await getLocalProfile(
          db,
          currentSession.user.id
        );

        if (isMounted) {
          setSession(currentSession);
          setHasLocalProfile(!!profile);
        }
      } catch (error) {
        console.error('Local profile lookup failed:', error);
      }
    }

    async function loadSession() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        await checkUser(data.session);
      } catch (error) {
        console.error('Session initialization failed:', error);
      } finally {
        if (isMounted) {
          setIsReady(true);
          await SplashScreen.hideAsync();
        }
      }
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      checkUser(newSession);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [db]);

  if (!isReady) return null;

  return (
    <>
      <NavigationBar style="light" />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected
          guard={!!session && hasLocalProfile}
        >
          <Stack.Screen name="(app)" />
        </Stack.Protected>

        <Stack.Protected
          guard={!session || !hasLocalProfile}
        >
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SQLiteProvider
      databaseName="mivon.db"
      onInit={initializeDatabase}
    >
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </SQLiteProvider>
  );
}