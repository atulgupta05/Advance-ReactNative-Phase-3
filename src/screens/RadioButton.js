import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RadioButton = () => {
    const [selectedRadio, setSelectedRadio] = React.useState(1);
    const skills = [
        { id: 1, name: 'React' },
        { id: 2, name: 'Node' },
        { id: 3, name: 'Python' },
        { id: 4, name: 'Java' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            {skills.map((skill, index) => (
                <TouchableOpacity key={index} onPress={() => setSelectedRadio(skill.id)}>
                    <View style={styles.radioContainer}>
                        <View style={styles.radioButton}>
                            {
                                selectedRadio === skill.id && (
                                    <View style={styles.radioButtonInner}></View>
                                )
                            }
                        </View>
                        <Text style={styles.radioButtonText}>{skill.name}</Text>
                    </View>
                </TouchableOpacity>
            ))}



            {/* Second Radio Button for Practice */}

            {/* <TouchableOpacity onPress={() => setSelectedRadio(2)}>
                <View style={styles.radioContainer}>
                    <View style={styles.radioButton}>
                        {
                            selectedRadio === 2 && (
                                <View style={styles.radioButtonInner}></View>
                            )
                        }
                    </View>
                    <Text style={styles.radioButtonText}>Radio 2</Text>
                </View>
            </TouchableOpacity> */}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginVertical: 10,
    },
    radioButton: {
        height: 40,
        width: 40,
        borderColor: "black",
        borderWidth: 1,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioButtonInner: {
        height: 20,
        width: 20,
        backgroundColor: "black",
        borderRadius: 50,
    },
    radioButtonText: {
        fontSize: 20,
        color: '#000',
    },
})

export default RadioButton;