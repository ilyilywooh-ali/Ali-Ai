
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My AI Chatbot</Text>

      <View style={styles.chat}>
        <Text style={styles.message}>
          Hello! Welcome to my chatbot.
        </Text>
      </View>

      <View style={styles.inputArea}>
        <TextInput
          placeholder="Type your message..."
          style={styles.input}
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    padding: 20,
    paddingTop: 60
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  chat: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 20
  },
  message: {
    backgroundColor: '#263449',
    color: 'white',
    padding: 15,
    borderRadius: 12,
    fontSize: 16
  },
  inputArea: {
    flexDirection: 'row',
    gap: 8
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    justifyContent: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
