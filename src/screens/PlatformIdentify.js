import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Platform } from 'react-native'

const PlatformIdentify = () => {
const platform = Platform.OS;

  return (
    <SafeAreaView>
      <Text>Platform Identify - {platform}</Text>
      {
        Platform.OS === 'ios' ? (
          <View style={{ backgroundColor: 'red', padding: 10, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontSize: 16 }}>iOS Platform</Text>
          </View>
        ) : (
          <View style={{ backgroundColor: 'blue', padding: 10, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontSize: 16 }}>Android Platform</Text>
          </View>
        )
      }

      <Text style={styles.viewText}>Hi I'm Atul Gupta</Text>
      <Text style={styles.viewText}>{JSON.stringify(Platform.OS)}</Text>
     

    </SafeAreaView>
  )
}

export default PlatformIdentify

const styles = StyleSheet.create({
    viewText: {
        fontSize: 16,
        color: Platform.OS === 'ios' ? 'orange' : 'red',
        textAlign: 'center',
    }
})