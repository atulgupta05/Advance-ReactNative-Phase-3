import { Button, StyleSheet, Text, View } from 'react-native'
import {useState} from 'react'

let name = "Atul Gupta"

function greet() {
    console.log("Hello World");
    return "Hello World";
}
let data = 100;

const handleGreet = () => {
    console.warn(--data);
    return data;
}

const FirstOne = () => {
 
    const [count, setCount] = useState(0);




    return (
        <View>
            <Text style={{ fontSize: 30 }}>First-One</Text>
            <Text style={{ fontSize: 30 }}>Like</Text>
            <Text style={{ fontSize: 30 }}>Share</Text>
            <Text style={{ fontSize: 30 }}>Subscribe</Text>
            <Button title="Click Me" />
            <Text style={{ fontSize: 30 }}>{name}</Text>
            <Button title="Greet" color={'purple'} onPress={() => alert(greet())} />
            <Button title="Warn" color={'red'} onPress={() => alert(handleGreet())} />
            <Text style={{ fontSize: 30 }}>{count}</Text>
            <Button title="Count" color={'blue'} onPress={() => setCount(count + 1)} />
        </View>
    )
}

export default FirstOne

const styles = StyleSheet.create({})