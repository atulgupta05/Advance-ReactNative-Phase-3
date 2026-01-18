import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { WebView } from 'react-native-webview'
import { SafeAreaView } from 'react-native-safe-area-context'

const WebViewReactNative = () => {
  return (
    <SafeAreaView style={{ flex: 1 }} >
      <WebView source={{uri: "https://atul-portfolio.pages.dev/" }}/>
    </SafeAreaView>
  )
}

export default WebViewReactNative

const styles = StyleSheet.create({})