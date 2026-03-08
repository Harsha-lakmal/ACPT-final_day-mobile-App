import React, { useState } from 'react';
import { View,  StyleSheet  } from 'react-native';
import {
  Avatar,
  Card,
  Button,
   
  Text,
  Icon,
  MD3Colors,
  TextInput,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <Card style={styles.card}>
        <View style={styles.header}>
          
          <Text variant="displaySmall">Login</Text>
        </View>

        <TextInput
          label="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button
          style={styles.button}
          mode="contained"
          onPress={() => console.log('Pressed')}
        >
          Login
        </Button>

        <Text style={styles.text}>Forget Password ?</Text>

        <Text style={styles.bottomText}>
          Dont have account ? <Text style={styles.register}>Register</Text>
        </Text>
      </Card>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justify: 'center',
    
  },
  card: {
    padding: 30,
    height: 600, // Removed quotes
    backgroundColor: 'transparent',
  },
  text: {
    textAlign: 'center',
    marginTop: 10, // Better to use margin than 'top' with quotes
  },
  bottomText: {
    textAlign: 'center',
    marginTop: 220, // Removed quotes
  },
});
export default HomeScreen;
