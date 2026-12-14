


import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  StatusBar
} from 'react-native';

import { registerRootComponent } from 'expo';

// Apne laptop ka current IP address yahan likhein
const API_URL = 'http://192.168.100.44:3001/chat';

function App() {
  const welcomeMessage = {
    id: 'welcome',
    sender: 'ai',
    text: "Hi, I'm Ali AI. How may I help you?"
  };

  const [messages, setMessages] = useState([welcomeMessage]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const newChat = () => {
    if (messages.length > 1) {
      setHistory(previous => [
        {
          id: Date.now().toString(),
          title: messages.find(m => m.sender === 'user')?.text || 'New Chat',
          messages: messages
        },
        ...previous
      ]);
    }

    setMessages([welcomeMessage]);
    setShowHistory(false);
  };

  const openChat = (chat) => {
    setMessages(chat.messages);
    setShowHistory(false);
  };

  const handleSend = async () => {
    const text = inputText.trim();

    if (!text || loading) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: updatedMessages
            .filter(m => m.id !== 'welcome')
            .map(m => ({
              role: m.sender === 'ai' ? 'assistant' : 'user',
              content: m.text
            }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI request failed');
      }

      setMessages(previous => [
        ...previous,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: data.reply || 'I could not generate a reply.'
        }
      ]);

    } catch (error) {
      console.log('Ali AI Error:', error.message);

      setMessages(previous => [
        ...previous,
        {
          id: (Date.now() + 2).toString(),
          sender: 'ai',
          text: 'Sorry! I could not connect to Ali AI. Please check your internet and backend server.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    'Explain Artificial Intelligence',
    'Write Python code',
    'Help me learn English',
    'Give me business ideas'
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar backgroundColor="#101426" barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setShowHistory(!showHistory)}
          style={styles.headerButton}
        >
          <Text style={styles.headerIcon}>☰</Text>
        </TouchableOpacity>

        <View style={styles.brand}>
          <Text style={styles.brandTitle}>✦ Ali AI</Text>
          <Text style={styles.onlineText}>Your Personal AI Assistant</Text>
        </View>

        <TouchableOpacity
          onPress={newChat}
          style={styles.headerButton}
        >
          <Text style={styles.headerIcon}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* CHAT HISTORY */}
      {showHistory && (
        <View style={styles.historyPanel}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Recent Chats</Text>
            <TouchableOpacity onPress={() => setShowHistory(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={newChat} style={styles.newChatButton}>
            <Text style={styles.newChatText}>＋  New Chat</Text>
          </TouchableOpacity>

          <ScrollView>
            {history.map(chat => (
              <TouchableOpacity
                key={chat.id}
                style={styles.historyItem}
                onPress={() => openChat(chat)}
              >
                <Text style={styles.historyItemText} numberOfLines={1}>
                  {chat.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* CHAT AREA */}
      <ScrollView
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
      >
        {messages.length === 1 && (
          <View style={styles.welcomeArea}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>✦</Text>
            </View>

            <Text style={styles.welcomeTitle}>
              Hi, I'm Ali AI
            </Text>

            <Text style={styles.welcomeSubtitle}>
              How may I help you today?
            </Text>

            <View style={styles.suggestionContainer}>
              {suggestions.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionCard}
                  onPress={() => setInputText(item)}
                >
                  <Text style={styles.suggestionText}>{item}</Text>
                  <Text style={styles.suggestionArrow}>↗</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {messages.length > 1 && messages.slice(1).map(message => (
          <View
            key={message.id}
            style={[
              styles.message,
              message.sender === 'user'
                ? styles.userMessage
                : styles.aiMessage
            ]}
          >
            {message.sender === 'ai' && (
              <Text style={styles.aiLabel}>✦ Ali AI</Text>
            )}

            <Text style={styles.messageText}>
              {message.text}
            </Text>
          </View>
        ))}

        {loading && (
          <Text style={styles.loadingText}>
            ✦ Ali AI is thinking...
          </Text>
        )}
      </ScrollView>

      {/* MESSAGE INPUT */}
      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Message Ali AI..."
          placeholderTextColor="#9299AE"
          value={inputText}
          onChangeText={setInputText}
          multiline
          editable={!loading}
        />

        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          disabled={loading}
        >
          <Text style={styles.sendText}>↑</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        Ali AI can make mistakes. Verify important information.
      </Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101426'
  },

  header: {
    height: 85,
    backgroundColor: '#171D35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#29304A'
  },

  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#252D4B',
    justifyContent: 'center',
    alignItems: 'center'
  },

  headerIcon: {
    color: '#FFFFFF',
    fontSize: 25
  },

  brand: {
    alignItems: 'center'
  },

  brandTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold'
  },

  onlineText: {
    color: '#AAB3D0',
    fontSize: 11
  },

  chatArea: {
    flex: 1
  },

  chatContent: {
    padding: 18,
    paddingBottom: 30,
    flexGrow: 1
  },

  welcomeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 45
  },

  logoCircle: {
    width: 85,
    height: 85,
    borderRadius: 28,
    backgroundColor: '#303A70',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#6875D8'
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 48
  },

  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold'
  },

  welcomeSubtitle: {
    color: '#AEB7D2',
    fontSize: 16,
    marginTop: 9,
    marginBottom: 35
  },

  suggestionContainer: {
    width: '100%',
    gap: 12
  },

  suggestionCard: {
    backgroundColor: '#1C2541',
    borderWidth: 1,
    borderColor: '#333E64',
    borderRadius: 16,
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  suggestionText: {
    color: '#E5E9F8',
    fontSize: 14
  },

  suggestionArrow: {
    color: '#9B9FFB',
    fontSize: 19
  },

  message: {
    maxWidth: '88%',
    padding: 15,
    borderRadius: 18,
    marginVertical: 9
  },

  userMessage: {
    backgroundColor: '#4556C7',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5
  },

  aiMessage: {
    backgroundColor: '#202943',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5
  },

  aiLabel: {
    color: '#A6ADFF',
    fontWeight: 'bold',
    marginBottom: 8
  },

  messageText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24
  },

  loadingText: {
    color: '#B8BDFE',
    margin: 12,
    fontSize: 14
  },

  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2541',
    borderWidth: 1,
    borderColor: '#39466D',
    borderRadius: 22,
    marginHorizontal: 12,
    paddingHorizontal: 12,
    paddingVertical: 7
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    maxHeight: 110,
    paddingHorizontal: 8,
    paddingVertical: 10
  },

  sendButton: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: '#5968E8',
    justifyContent: 'center',
    alignItems: 'center'
  },

  sendText: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold'
  },

  footerText: {
    color: '#747F9D',
    textAlign: 'center',
    fontSize: 10,
    paddingVertical: 8
  },

  historyPanel: {
    position: 'absolute',
    top: 85,
    bottom: 0,
    left: 0,
    width: '82%',
    maxWidth: 320,
    zIndex: 10,
    elevation: 10,
    backgroundColor: '#171D35',
    padding: 18,
    borderRightWidth: 1,
    borderRightColor: '#39466D'
  },

  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },

  historyTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold'
  },

  closeButton: {
    color: '#FFFFFF',
    fontSize: 22
  },

  newChatButton: {
    backgroundColor: '#4556C7',
    padding: 14,
    borderRadius: 13,
    marginBottom: 18
  },

  newChatText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  historyItem: {
    padding: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#303A58'
  },

  historyItemText: {
    color: '#DCE2F5',
    fontSize: 14
  }
});

registerRootComponent(App);
