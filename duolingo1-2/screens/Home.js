import { StyleSheet, View } from 'react-native';
import { Card } from 'react-native-paper';
import Btn from '../components/Btn';
import Btnvoltar from '../components/Btnvoltar';
import Avatar2 from '../components/Avatar2';

export default function Home({navigation}) {
  return (
    <View style={styles.container}>

      <Btnvoltar style={styles.button} onPress={() => navigation.goBack()}/>

      <Avatar2 style={styles.avatar}> </Avatar2>

      <Card style={styles.carta}>
        
        <Btn titulo="Inglês" cor='#d6d6d6' cortexto='black' 
        onPress={()=>alert("Inglês selecionado!")}/>
        <Btn titulo="Espanhol" cor='#d6d6d6' cortexto='black' 
        onPress={()=>alert("Espanhol selecionado!")}/>
        <Btn titulo="Mandarim" cor='#d6d6d6' cortexto='black' 
        onPress={()=>alert("Mandarim selecionado!")}/>
        <Btn titulo="Coreano" cor='#d6d6d6' cortexto='black' 
        onPress={()=>alert("Coreano selecionado!")}/>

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
  carta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    marginTop: 10,
    marginBottom: 50,
  },
});