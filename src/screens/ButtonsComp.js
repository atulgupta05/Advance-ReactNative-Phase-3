import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, Button, TouchableHighlight, StyleSheet } from 'react-native'

const ButtonsComp = () => {
    return (
        <SafeAreaView style={styles.mainContainer}>
                <TouchableHighlight>
                    <Text style={styles.button}>ButtonsComp</Text>
                </TouchableHighlight>

                <TouchableHighlight>
                    <Text style={styles.button}>ButtonsComp</Text>
                </TouchableHighlight>

                <TouchableHighlight>
                    <Text style={styles.button}>ButtonsComp</Text>
                </TouchableHighlight>

                <TouchableHighlight>
                    <Text style={styles.button}>ButtonsComp</Text>
                </TouchableHighlight>

                <TouchableHighlight>
                    <Text style={styles.button}>ButtonsComp</Text>
                </TouchableHighlight>

                <TouchableHighlight>
                    <Text style={[styles.button, styles.succes]}>ButtonsComp</Text>
                </TouchableHighlight>
                <TouchableHighlight>
                    <Text style={[styles.button, styles.primary]}>ButtonsComp</Text>
                </TouchableHighlight>
        </SafeAreaView>
    )
}

export default ButtonsComp;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
    },
    button:{
        margin: 10,
        backgroundColor: 'orange',
        color: 'white',
        padding: 10,
        borderRadius: 5,
        textAlign: 'center',
        borderRadius: 10,
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 1,
        shadowRadius: 3.84,
        elevation: 15,
    },
    succes:{
        backgroundColor: 'green',
    },
    primary:{
        backgroundColor: 'blue',
    }
});