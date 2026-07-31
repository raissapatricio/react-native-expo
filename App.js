import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Image
          style={styles.tinyLogo}
          source={{
            uri: 'https://reactnative.dev/img/tiny_logo.png',
          }}
        />
        <Text style={styles.textLogo}>APP Legal</Text>
      </View>

      <View style={styles.box2}>
      {/* //criar um card de usuário com avatar, nome e email */}

      <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={{
            uri: 'https://i.pinimg.com/236x/16/b0/6b/16b06bae6601e109f743cebfa07a5c71.jpg',
          }}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Raiden Shogun</Text>
          <Text style={styles.userEmail}>raiden.shogun@example.com</Text>
        </View>
      </View>

      <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={{
            uri: 'https://i.pinimg.com/564x/a3/70/e4/a370e4b41f99752c70dd1bc5df948e3d.jpg',
          }}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Flins</Text>
          <Text style={styles.userEmail}>flins@example.com</Text>
        </View>
      </View>

        <View style={styles.cardUser}>
        <Image
          style={styles.userAvatar}
          source={{
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0s9GBYf1q511Ye1L9wa5Im3TO8n6uxfoVTNMRoVWvpSNSNeMCY7HBLur5&s=10',
          }}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>Xianyun</Text>
          <Text style={styles.userEmail}>xianyun@example.com</Text>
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
    backgroundColor: '#764fb4',
    padding: 20,
    gap: 20
  },
  box2: {
    flex: 1,
    backgroundColor: '#b6a7ce'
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
  }
});