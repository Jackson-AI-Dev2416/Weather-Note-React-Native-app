import { View, TextInput, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { router, useLocalSearchParams, Stack } from 'expo-router';
import { saveMemo, updateMemo } from '../utils/storage';

export default function WriteScreen() {
  const { id, existingTitle, existingContent } = useLocalSearchParams<{
    id?: string;
    existingTitle?: string;
    existingContent?: string;
  }>();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const isEditing = !!id;

  useEffect(() => {
    if (existingTitle && existingContent) {
      setTitle(existingTitle);
      setContent(existingContent);
    }
  }, [existingTitle, existingContent]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Notice', 'Please enter a title');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Notice', 'Please enter some content');
      return;
    }

    const now = new Date().toLocaleString('ko-KR');

    if (isEditing) {
      await updateMemo({
        id: id!,
        title: title.trim(),
        content: content.trim(),
        date: now,
      });
      Alert.alert('Success', 'Memory updated ✨');
    } else {
      const newMemo = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        date: now,
      };
      await saveMemo(newMemo);
    }
    
    router.back();
  };

  return (
    <>
      <Stack.Screen 
        options={{
          headerRight: () => (
            <TouchableOpacity onPress={handleSave} style={styles.headerButton}>
              <Text style={styles.headerButtonText}>Save</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <View style={styles.container}>
        <TextInput
          style={styles.titleInput}
          placeholder="Title"
          placeholderTextColor="#475569"
          value={title}
          onChangeText={setTitle}
        />
        
        <TextInput
          style={styles.contentInput}
          placeholder="Write your story here..."
          placeholderTextColor="#475569"
          multiline
          textAlignVertical="top"
          value={content}
          onChangeText={setContent}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
  },
  headerButton: {
    marginRight: 16,
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  headerButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  titleInput: {
    fontSize: 22,
    fontWeight: '600',
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#334155',
    marginBottom: 20,
    color: '#f1f5f9',
  },
  contentInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#cbd5e1',
    paddingTop: 12,
  },
});