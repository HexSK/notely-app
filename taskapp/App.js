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
      { taskId: Math.random().toString(), taskName: text, status: "todo" }
    ]);

    setText("");
  }

  function deleteTaskHandler(id) {
    setTaskList((currentTasks) => {
      return currentTasks.filter((task) => task.taskId !== id);
    });
  }

  function completeTaskHandler(id) {
    setTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.taskId === id
          ? { ...task, status: task.status === "todo" ? "done" : "todo" }
          : task
      )
    );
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
            <View style={styles.taskRow}>
              <Pressable 
                onPress={() => completeTaskHandler(item.taskId)}
                style={[
                  styles.taskItem, 
                  { backgroundColor: item.status === "todo" ? '#ffe600' : '#0f0' }
                ]}
              >
                <Text style={[
                  styles.taskName, 
                  { color: item.status === "todo" ? '#1f1f1f' : '#000' }
                ]}>
                  {item.itemName || item.taskName}
                </Text>
              </Pressable>

              <Pressable onPress={() => deleteTaskHandler(item.taskId)}>
                <View style={styles.deleteBtn}>
                  <Text style={styles.deleteText}>Delete</Text>
                </View>
              </Pressable>
            </View>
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
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  taskItem: {
    flex: 4,
    padding: 12,
    borderColor: '#e9ecef',
    borderWidth: 1,
    borderRadius: 6,
    marginRight: 8,
  },
  taskName: {
    fontWeight: 'bold',
  },
  deleteBtn: {
    backgroundColor: "#ff3b30",
    borderRadius: 6,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});