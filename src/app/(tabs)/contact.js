import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router'

export default function ContactScreen() {

  const router = useRouter()

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Image
          style={styles.tinyLogo}
          source={'https://static.wikia.nocookie.net/gensin-impact/images/e/e8/System_Miliastra_Wonderland.png/revision/latest?cb=20251027020210'}
        />
        <Text style={styles.textLogo}>Contato</Text>
          <FontAwesome5 style={styles.iconHome} name="home" size={24} color="#FFF" onPress={() => router.push('/')} />
      </View>

      <View style={styles.box2}>
      {/* //criar um card de usuário com avatar, nome e email */}

      <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={'https://static.wikia.nocookie.net/gensin-impact/images/9/98/Varka_Icon.png/revision/latest/scale-to-width-down/250?cb=20260119061922'}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Varka</Text>
          <Text style={styles.userEmail}>varka@example.com</Text>
        </View>
      </View>

      <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={'https://static.wikia.nocookie.net/gensin-impact/images/a/af/Flins_Icon.png/revision/latest/scale-to-width-down/250?cb=20250910175819'}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Flins</Text>
          <Text style={styles.userEmail}>flins@example.com</Text>
        </View>
      </View>

        <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={'https://static.wikia.nocookie.net/gensin-impact/images/d/d3/Xianyun_Icon.png/revision/latest/scale-to-width-down/250?cb=20240131020302'}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Xianyun</Text>
          <Text style={styles.userEmail}>xianyun@example.com</Text>
        </View>
      </View>

            <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={'https://static.wikia.nocookie.net/gensin-impact/images/d/da/Mavuika_Icon.png/revision/latest/scale-to-width-down/250?cb=20250101070636'}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Mavuika</Text>
          <Text style={styles.userEmail}>mavuika.pyro@example.com</Text>
        </View>
      </View>

                  <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={'https://preview.redd.it/zibai-and-illuga-icons-via-kuroo-nyx-v0-yzx01sbm2z4g1.jpg?width=256&format=pjpg&auto=webp&s=837eb13d254c8587a7c02171ae8f008f3ea3ad79'}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Zibai</Text>
          <Text style={styles.userEmail}>zibai.moon@example.com</Text>
        </View>
      </View>
      </View>
       <StatusBar style="auto" />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffdf4f',
  },
  box: {
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#01171a',
    padding: 20,
    gap: 20
  },
  box2: {
    flex: 1,
    backgroundColor: '#cfc7ae'
  },
  tinyLogo: {
    width: 60,
    height: 60,
  },
  textLogo: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold'
  },
  cardUser: {
    width: '90%',
    marginTop: 20,
    marginHorizontal: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  userInfo: {
    marginLeft: 20,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  iconUser:{
    marginLeft: 'auto',
  }
});