import { StyleSheet, Text, View, StatusBar , Button} from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const StatusBarPractice = () => {
const[Hidden, setHidden] = useState(false);
const[barStyleS, setBarStyleS] = useState("light-content")

  return (
    <SafeAreaView>
      <StatusBar barStyle={barStyleS} backgroundColor='orange' hidden={Hidden}/>
      <Button title={`${Hidden ? 'Show' : 'Hide'} Status Bar`} onPress={() => setHidden(!Hidden)} />
      {/* <Button title="Show Status Bar" onPress={() => setHidden(false)} /> */}
      <Button title="Change Bar Style" onPress={() => setBarStyleS(barStyleS === 'light-content' ? 'dark-content' : 'light-content')} />
    </SafeAreaView>
  )
}

export default StatusBarPractice;

const styles = StyleSheet.create({

})