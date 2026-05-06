import {View, Image, StyleSheet} from 'react-native'

export default function Avatar() {
  return(
    <View>
     <Image style={styles.avatar} source={require('../assets/duolingo.png')} />
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: {
    width: 120,
    height: 120,
    marginLeft: 67,
  }
})