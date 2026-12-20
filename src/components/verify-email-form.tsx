import { router } from 'expo-router';
import { Loader2 } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { type TextStyle, View } from 'react-native';

import { Captcha } from '@/components/auth/Captcha';
import { Button } from '@/components/ui/button';
import {
  CardDescription,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/context/AuthContext';
import { useSQLiteContext } from 'expo-sqlite';
import { supabase } from '../../lib/supabase';

type Props = {
  email: string;
};

const RESEND_CODE_INTERVAL_SECONDS = 30;

const TABULAR_NUMBERS_STYLE: TextStyle = {
  fontVariant: ['tabular-nums'],
};

export function VerifyEmailForm({ email }: Props) {
  const { countdown, restartCountdown } = useCountdown(
    RESEND_CODE_INTERVAL_SECONDS
  );

  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [showCaptcha, setShowCaptcha] = useState(false);

  const db = useSQLiteContext();

  const {
    setSession,
    setHasLocalProfile,
  } = useAuth();

  async function onSubmit() {
    if (!email || !code.trim()) {
      setAuthError('Please enter your verification code.');
      return;
    }

    try {
      setLoading(true);
      setAuthError(null);

      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: code.trim(),
        type: 'email',
      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      const { user, session } = data;

      if (user && session) {
        const profile = {
          id: user.id,
          full_name: user.user_metadata?.full_name ?? null,
          avatar_url: user.user_metadata?.avatar_url ?? null,
        };

        // Save to Supabase
        const { error: profileError } = await supabase
          .from('profiles')
          .upsert(profile, { onConflict: 'id' });

        if (profileError) {
          console.error('Cloud profile creation failed:', profileError);
        }

        // Save to SQLite
        await db.runAsync(
          `INSERT INTO profiles (id, full_name, avatar_url)
          VALUES (?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            full_name = excluded.full_name,
            avatar_url = excluded.avatar_url`,
          [profile.id, profile.full_name, profile.avatar_url]
        );

        setSession(session);
        setHasLocalProfile(true);
      }

      

      // <-- Removed router.replace('/(app)/home')! Stack.Protected redirects automatically.
    } catch (error) {
      console.error(error);
      setAuthError('Unexpected error during verification.');
    } finally {
      setLoading(false);
    }
  }

  async function resendCode() {
    if (!captchaToken) {
      setAuthError('Please complete the CAPTCHA first.');
      return;
    }

    try {
      setLoading(true);
      setAuthError(null);

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          captchaToken,
        },
      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      setCode('');
      setShowCaptcha(false);
      setCaptchaToken(null);
      restartCountdown();
    } catch (error) {
      console.error(error);
      setAuthError('Unable to resend the verification code.');
    } finally {
      setLoading(false);
    }
  }

 return (
  <View className="gap-6">
    <View className="gap-2">
      <CardTitle className="text-center text-xl">
        Verify your email
      </CardTitle>

      <CardDescription className="text-center">
        Enter the verification code sent to {email}
      </CardDescription>
    </View>

    <View className="gap-6">
      <View className="gap-1.5">
        <Label htmlFor="code">Verification code</Label>

        <Input
          id="code"
          value={code}
          onChangeText={setCode}
          autoCapitalize="none"
          returnKeyType="send"
          keyboardType="numeric"
          autoComplete="sms-otp"
          textContentType="oneTimeCode"
          onSubmitEditing={onSubmit}
          placeholder="Enter 8-digit code"
          className={`border ${authError ? 'border-red-500' : 'border-border'}`}
          maxLength={8}
        />

        <Button
          variant="link"
          size="sm"
          disabled={countdown > 0 || loading}
          onPress={() => {
            setAuthError(null);
            setCaptchaToken(null);
            setShowCaptcha(true);
          }}
        >
          <Text className="text-center text-xs">
            Didn't receive the code? Resend{' '}
            {countdown > 0 && (
              <Text className="text-xs" style={TABULAR_NUMBERS_STYLE}>
                ({countdown})
              </Text>
            )}
          </Text>
        </Button>

        {showCaptcha ? (
          <View className="gap-3">
            <Text className="text-sm text-muted-foreground">
              Complete the CAPTCHA to request a new code.
            </Text>

            <Captcha onToken={setCaptchaToken} />

            <Button
              onPress={resendCode}
              disabled={!captchaToken || loading}
              className="w-full"
            >
              <Text>
                {loading ? 'Sending...' : 'Confirm resend'}
              </Text>
            </Button>

            <Button
              variant="link"
              onPress={() => {
                setShowCaptcha(false);
                setCaptchaToken(null);
                setAuthError(null);
              }}
            >
              <Text>Cancel resend</Text>
            </Button>
          </View>
        ) : (
          <View className="gap-3">
            <Button
              className="w-full"
              onPress={onSubmit}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 color="white" className="mr-2 h-4 w-4 animate-spin" />
                  <Text>Verifying...</Text>
                </>
              ) : (
                <Text>Verify</Text>
              )}
            </Button>

            <Button
              variant="link"
              className="mx-auto"
              onPress={() => router.back()}
            >
              <Text>Cancel</Text>
            </Button>
          </View>
        )}
        {authError && (
          <Text className="text-sm text-red-500">{authError}</Text>
        )}
      </View>

      </View>
  </View>
);
}
function useCountdown(seconds = 30) {
  const [countdown, setCountdown] = useState(seconds);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopCountdown = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const restartCountdown = useCallback(() => {
    stopCountdown();
    setCountdown(seconds);

    intervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          stopCountdown();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);
  }, [seconds, stopCountdown]);

  useEffect(() => {
    restartCountdown();
    return stopCountdown;
  }, [restartCountdown, stopCountdown]);

  return { countdown, restartCountdown };
}
