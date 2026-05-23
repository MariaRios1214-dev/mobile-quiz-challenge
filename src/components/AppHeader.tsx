import {
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';

type AppHeaderProps = {
  title: string;
};

export default function AppHeader({
  title,
}: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>

      <Image
        source={require('../../assets/images/Logo_VIU.png')}
        style={styles.logo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: 'bold',
  },

  logo: {
    width: 100,
    height: 50,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    resizeMode: 'contain',
  },
});