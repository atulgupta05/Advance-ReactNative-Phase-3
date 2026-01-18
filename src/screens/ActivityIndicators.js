import { StyleSheet, Text, View, ActivityIndicator, Button } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const ActivityIndicators = () => {
  const [loading, setLoading] = useState(false);
  const displayLoader = () => {
    setLoading(true);

    // Just Consider api call in 3 seconds
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  };


  return (
    <SafeAreaView style={styles.container}>
      <View>
        <ActivityIndicator size="large" color="#0000ff" animating={loading} />
        <Button title="Show Loader" onPress={displayLoader} />
      </View>
    </SafeAreaView>
  )
}

export default ActivityIndicators;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})