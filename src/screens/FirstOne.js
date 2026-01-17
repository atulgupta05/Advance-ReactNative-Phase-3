import React from 'react'
import { Button, StyleSheet, Text, TextInput, View, FlatList, ScrollView, SectionList } from 'react-native'
import { useState } from 'react'
import ExStyles from './FirstOneCSS'

const users = [
    { id: 1, name: 'Atul', email: 'atul@gmail.com', data : ["c", "c++"] },
    { id: 2, name: 'Gupta', email: 'gupta@gmail.com', data : ["java", "python"] },
    { id: 3, name: 'Singh', email: 'singh@gmail.com', data : ["javascript", "typescript"] },
    { id: 4, name: 'Ankit', email: 'ankit@gmail.com', data : ["react", "vue"] },
    { id: 5, name: 'Raj', email: 'raj@gmail.com', data : ["angular", "svelte"] },
    { id: 6, name: 'Rahul', email: 'rahul@gmail.com', data : ["node", "express"] },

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

    return (
        <View>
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

            <Text style={{ fontSize: 30, margin: 50 }}>Section List Syntax</Text>
            <SectionList
            sections = {users}
            renderSectionHeader={({section:{name}}) => {
                return <Text style={styles.items}>{name}</Text>
            }}
            renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
            />


        </View>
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
    // box: {
    //     flexDirection: 'row',
    //     borderWidth: 2,
    //     borderColor: 'gray',
    //     marginBottom: 10,
    // }
})
