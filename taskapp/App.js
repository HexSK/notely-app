import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, Pressable } from 'react-native';

export default function App() {
  const [text, setText] = useState("");
  const [taskList, setTaskList] = useState([]);

  function inputChangeHandler(vpisanyText) {
    setText(vpisanyText);
  }

  function addTaskHandler() {
    if (text.trim() === "") return;
    
    setTaskList((terazTasks) => [
      ...terazTasks, 
      { taskId: Math.random().toString(), taskName: text }
    ]);
    
    setText("");
  }

  function deleteTaskHandler(id) {
  setTaskList((currentTasks) => {
    return currentTasks.filter((task) => task.taskId !== id);
  });
}

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Zadaj ulohu..." 
          onChangeText={inputChangeHandler}
          value={text}
        />
        <Button title="PRIDAT" onPress={addTaskHandler} />
      </View>

      <View style={styles.taskListContainer}>
        <FlatList
  data={taskList}
  keyExtractor={(item) => item.taskId}
  renderItem={({ item }) => (
    <Pressable onPress={() => deleteTaskHandler(item.taskId)}>
      <View style={styles.taskItem}>
        <Text>{item.taskName}</Text>
      </View>
    </Pressable>
  )}
/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    paddingBottom: 24,
  },
  input: {
    borderWidth: 2,
    borderColor: '#1f1f1f',
    width: '75%',
    padding: 8,
    borderRadius: 6,
  },
  taskListContainer: {
    flex: 4,
  },
  taskItem: {
    padding: 10,
    marginVertical: 4,
    backgroundColor: '#f8f9fa',
    borderColor: '#e9ecef',
    borderWidth: 1,
    borderRadius: 6,
  },
});