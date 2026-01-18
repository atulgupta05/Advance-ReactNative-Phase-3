import { StyleSheet, Text, View, Button, Modal } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const SetModal = () => {

    const [modalVisible, setModalVisible] = React.useState(false)

    return (
        <SafeAreaView style={styles.container}>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}>

                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Hi Atul Gupta</Text>
                        <Button title="Close Modal" onPress={() => setModalVisible(false)} />
                    </View>
                </View>

            </Modal>
            <View style={styles.buttonView}>
                <Button title="Open Modal" onPress={() => setModalVisible(true)} />
            </View>

        </SafeAreaView>
    )
}

export default SetModal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonView: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 30,
        borderRadius: 20,
        shadowColor: 'black',
        elevation: 10,
    },
    modalText: {
        fontSize: 20,
        color: 'black',
        marginBottom: 20,
    },
})