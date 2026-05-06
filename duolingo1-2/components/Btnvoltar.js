import { StyleSheet, TouchableOpacity, Text} from 'react-native'

export default function Btn({onPress}) {
  return (
    <TouchableOpacity style={styles.button} onPress = {onPress}>
      <Text style={styles.text}>Voltar</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    padding: 7,
    borderRadius: 8, 
    backgroundColor: '#d6d6d6',
    alignSelf: 'flex-start',
    alignItems: 'center',
    width: 90,
    marginTop: 100,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
});