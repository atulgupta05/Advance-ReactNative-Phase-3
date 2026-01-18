import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const CustomModalMake = () => {
    const [modalVisible, setModalVisible] = React.useState(false);

    return (
        <SafeAreaView style={styles.container}>
            {modalVisible &&
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Modal Content</Text>
                        <Button title='CLOSE' onPress={() => setModalVisible(false)} />
                    </View>
                </View>
            }
            <Button style={styles.openBoxButton} title="Open Dialog Box" onPress={() => setModalVisible(true)} />
        </SafeAreaView>
    )
}

export default CustomModalMake

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        // alignItems: 'center',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(50, 50, 50, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        height: 200,
        width: '80%',
    },
    modalText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
})