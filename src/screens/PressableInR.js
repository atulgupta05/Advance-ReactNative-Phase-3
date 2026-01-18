import { StyleSheet, Text, View, Pressable, Alert } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const PressableInR = () => {
    return (
        <SafeAreaView style={styles.main}>
            <Pressable 
            onPress={() => {Alert.alert("Normal Press")}}
            onLongPress={() => {Alert.alert("Long Press")}}>
                <Text style={styles.buttonPressable}>PressableInR</Text>
            </Pressable>

        </SafeAreaView>
    )
}

export default PressableInR

const styles = StyleSheet.create({
    main: {
        flex: 1,
        justifyContent: "center",
    },
    buttonPressable: {
        backgroundColor: 'blue',
        color: 'white',
        padding: 10,
        margin: 10,
        borderRadius: 20,
        fontSize: 20,
        textAlign:"center",

    }
})