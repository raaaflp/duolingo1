import {View, Image, StyleSheet} from 'react-native'

export default function Avatar() {
  return(
    <View>
     <Image style={styles.avatar} source={require('../assets/duolingo2-removebg-preview.png')} />
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: {
    width: 110,
    height: 110,
    marginRight: 30,
    alignSelf: 'flex-end',
    marginTop: 1,
    marginBottom: 2,
  }
})