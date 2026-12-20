import { Link } from 'expo-router';
import { View } from 'react-native';
import Logo from '../shared/Logo';

export default function Header(){
  return (
    <View className='flex-row gap-2 items-center bg-background pl-4 pt-12 h-24'>
      <Link href={'/'}>
        <Logo />
      </Link>
    </View> 
  )
}