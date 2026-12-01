import { themes } from '@/constants/Colors';
import { user } from '@/data/kaizen';
import { Bell } from 'lucide-react-native';
import { Image, StyleSheet, Text, View, useColorScheme } from "react-native";


export default function HeaderHome(){

   // dark mode right mode
  const colorscheme = useColorScheme() ?? 'light';
  const theme = colorscheme == 'dark' ? themes.dark : themes.light;

  // styles
  const styles = getStyles(theme);

  //time
  const now = new Date();
  const hour = now.getHours();


  return (
  <View style={[styles.container]}>
    <View style={styles.content}>
      <View style={styles.leftSide}>
        <Image 
          source={user.avatar} 
          style={{
            borderRadius: 20,
            width: 40,
            height: 40,
          }}
        />
        <Text style={styles.title}>
          {hour < 12 ? 'Good morning': hour < 18 ? 'Good afternoon': 'Good evening'}, {user.greetingName} 
        </Text>
      </View>

      <View>
        <Bell width={20} height={20} color={theme.primary} />
      </View>
    </View>
  </View>
  );
}

export const getStyles = (theme: typeof themes.light) => StyleSheet.create({
  container: {
    height: 120,
    backgroundColor: theme.background,
    paddingTop: 32,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  leftSide: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  title: {
    fontWeight: 500,
    color: theme.primary,
  }
});