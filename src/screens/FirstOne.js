import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, StyleSheet, Text, TextInput, View, FlatList, ScrollView, SectionList } from 'react-native'
import { useState } from 'react'
import ExStyles from './FirstOneCSS'

const users = [
    { id: 1, name: 'Atul', email: 'atul@gmail.com', data: ["c", "c++"] },
    { id: 2, name: 'Gupta', email: 'gupta@gmail.com', data: ["java", "python"] },
    { id: 3, name: 'Singh', email: 'singh@gmail.com', data: ["javascript", "typescript"] },
    { id: 4, name: 'Ankit', email: 'ankit@gmail.com', data: ["react", "vue"] },
    { id: 5, name: 'Raj', email: 'raj@gmail.com', data: ["angular", "svelte"] },
    { id: 6, name: 'Rahul', email: 'rahul@gmail.com', data: ["node", "express"] },

]

const makers = [
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
    'Atul',
    'Gupta',
    'Ankit',
]

const FirstOne = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('FirstOne rendered');
        console.log('Count:', count);
    }, [count])


    return (
        <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.container}>
            {/* <Text style={{ fontSize: 30, marginTop: 50 }}>List Start Here</Text>
            <FlatList
                data={users}
                renderItem={({ item }) => (
                    <Text key={item.id} style={styles.item}>{item.name}</Text>
                )}
                keyExtractor={(item) => item.id.toString()}
            /> */}

            {/* <Text style={{ fontSize: 30, margin: 50 }}>End of List makers</Text>
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
            {
                makers.map((maker, index) => (
                    <Text key={index} style={styles.item}>{maker}</Text>
                ))
            }
            </View> */}

            {/* <Text style={{ fontSize: 30, marginTop: 50 }}>Grid Control</Text>
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            <Text style={styles.item}>Hello</Text>
            </View> */}

            {/* <Text style={{ fontSize: 30, margin: 50 }}>Loops in flatList</Text>
            <FlatList
                data={users}
                renderItem={({ item }) =><UserData item={item} />}
            /> */}

            {/* <Text style={{ fontSize: 30, margin: 50 }}>Section List Syntax</Text>
            <SectionList
            sections = {users}
            renderSectionHeader={({section:{name}}) => {
                return <Text style={styles.items}>{name}</Text>
            }}
            renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
            /> */}
            {/* <Text style={{ fontSize: 30, margin: 50, color: 'blue' }}>FirstOne - {count}</Text>
            <Button title="Increment" onPress={() => setCount(count + 1)} /> */}

                <View style={styles.box1}>
                    <View style={styles.box1innerbox1}></View>
                    <View style={styles.box1innerbox2}></View>
                    <View style={styles.box1innerbox3}></View>
                </View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                {/* <View style={{flex: 1, backgroundColor: 'yellow'}}></View> */}

            

        </View>
        </SafeAreaView>
    )
};


// const UserData = (props) => {
//     const item = props.item;
//     return (
//         <View style={styles.box}>
//             <Text style={styles.item}>{item.name}</Text>
//             <Text style={styles.item}>{item.email}</Text>
//         </View>
//     )
// };


export default FirstOne;

const styles = StyleSheet.create({
    item: {
        fontSize: 25,
        color: 'orange',
        flex: 1,
        marginLeft: 30,
        // backgroundColor: 'skyblue',
    },
    items: {
        fontSize: 30,
        color: 'blue',
        flex: 1,
        margin: 20,
        // backgroundColor: 'skyblue',
    },
    container: {
        flex: 1,
    },
    box1: {
        flex: 2,
        backgroundColor: 'red',
        flexDirection: 'row',
    },
    box2: {
        flex: 1,
        backgroundColor: 'green',
    },
    box3: {
        flex: 1,
        backgroundColor: 'blue',
    },
    box1innerbox1: {
        flex: 1,
        backgroundColor: 'yellow',
        margin: 10,
    },
    box1innerbox2: {
        flex: 1,
        backgroundColor: 'pink',
        margin: 10,
    },
    box1innerbox3: {
        flex: 1,
        backgroundColor: 'orange',
        margin: 10,
    },
    // box: {
    //     flexDirection: 'row',
    //     borderWidth: 2,
    //     borderColor: 'gray',
    //     marginBottom: 10,
    // }
})
