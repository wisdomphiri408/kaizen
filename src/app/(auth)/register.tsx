import { Captcha } from '@/components/auth/Captcha';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VerifyEmailForm } from '@/components/verify-email-form';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { supabase } from '../../../lib/supabase';

export default function EmailAuth(){

  const [ email, setEmail ] = useState<string>('');
  const [ loading, setLoading ] = useState<boolean>(false);
  const [ authError, setAuthError ] = useState<string | null>(null);
  const [ emailSent, setEmailSent ] = useState<boolean>(false);
  const [ captchaToken, setCaptchaToken ] = useState<string | null>(null);


  async function signInWithEmail() {
    try{
      setLoading(true);


      const cleanEmail = email.trim();

      if(!cleanEmail){
        setAuthError('Please enter your email address.');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(cleanEmail)) {
        setAuthError('Please enter a valid email address.');
        return;
      }
      
      if (!captchaToken) {
        setAuthError('Please complete the CAPTCHA first.');
        return;
      }


      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          captchaToken: captchaToken,
        },
      });

      if(error) {
        setAuthError(error.message);
        return;
      }

      setEmailSent(true);
    }
  catch(error){
    console.error(error);
  } finally{
    setLoading(false);
  }

  }
  return (
    <ScrollView 
      contentContainerClassName='flex-grow'
      className='bg-background'>
      <View className='flex-1 justify-center gap-2 px-8'>
        {emailSent ?(
          <VerifyEmailForm email={email}  />
        ):(
        <>
          <Input 
            keyboardType={'email-address'} 
            autoCapitalize={'none'} 
            value={email}
            className={`text-foreground ${authError ? 'border-red-500': ' border-border'}`} placeholder='Email'
            onChangeText={setEmail}
          />
          
          <Captcha onToken={setCaptchaToken} />

          {authError && (
            <Text className='text-red-500'>
              {authError}
            </Text>
          )}  

          <View className='items-end'>
            <Button onPress={signInWithEmail}  className='bg-black/10 border border-border w-20 active:bg-black/5'>
              {loading ? (
                <>
                  <Text className='text-foreground'>Sending...</Text>
                </>
              ) : (
                <Text className='text-foreground'>Send</Text>
              )}
            </Button>
          </View> 
        </>
        )}
      </View>
    </ScrollView>
  )
}
