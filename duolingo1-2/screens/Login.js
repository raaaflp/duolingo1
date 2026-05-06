import { StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';
import Btn from '../components/Btn';
import Avatar from '../components/Avatar';

export default function Login({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}></Text>
      <Card style={styles.carta}>
        <Avatar></Avatar>
        <Btn titulo = "Log In" cor = '#33e629' cortexto = 'white' 
        onPress={() => navigation.navigate('Home')}/>

        <Btn titulo = "Sign In" cor = '#d6d6d6' cortexto = 'black' 
        onPress={() => navigation.navigate('Signin')}/>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#787878',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  carta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    marginTop: 50,
  }
});
