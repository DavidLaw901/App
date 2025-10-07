import {View, Text, TextInput, Button} from 'react-native'
import React, {useEffect, useState} from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from "@react-native-async-storage/async-storage";

const [name, setName] = useState('Taylor');

const Play = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const setStringValue = async (value) => {
    try {
      await AsyncStorage.setItem('useName', value)
    } catch(e) {
      // save error
    }
  }

  const handleSubmit = () => {
    // Perform validation and submission logic here
    console.log('Username:', username);
    console.log('Password:', password);
    setStringValue(username);

    alert('saved');
  };

  const getMyStringValue = async () => {
    try {
      const localValue = await AsyncStorage.getItem('useName');
      if(localValue !== null) {
        alert(localValue);
      }
    } catch(e) {
      // read error
    }
  }

  useEffect(()=> {
    getMyStringValue();
  }, [])

  return (
    <View>
      <Text>Username:</Text>
      <TextInput
        placeholder="Enter username"
        value={username}
        onChangeText={setUsername}
      />

      <Text>Password:</Text>
      <TextInput
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
export default Play
