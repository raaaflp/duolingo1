import { StyleSheet, TouchableOpacity, Text} from 'react-native'

export default function Btn({titulo, onPress, cor, cortexto}) {
  return (
    <TouchableOpacity style={[styles.button, {backgroundColor: cor}]} 
    onPress = {onPress} >
      <Text style={[styles.text, {color: cortexto}]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    padding: 12,
    borderRadius: 8, 
    alignItems: 'center',
    margin: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold'
  },
});