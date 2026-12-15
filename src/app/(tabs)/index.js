import { StyleSheet, Text, View, Button, TouchableOpacity, ScrollView, Pressable } from 'react-native';
import { TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useTasks } from '../../contexts/taskContets';
import useTheme from '../../store/useTheme';

export default function Home() {

  const { task, setTask, tasks, setTasks, selectedTask, setSelectedTask } = useTasks();

  const color = useTheme((state) => state.color);
  const statusBarStyle = useTheme((state) => state.statusBarStyle);
  const isDark = color.background === '#0B121E';
  const accent = isDark ? '#5e5757' : '#0077CC';

  const addTask = () => {   // function new button sichan yseral
    const trimmed = task.trim();  //space yatefal e.g  |    learn react |--> | learn react| 
    if (trimmed.length > 0) {  // snt fidel endesafe yfetshal

      //  hulu yametal trimmed wtetun ykeyral
      setTask("") //button keteneka behuala learn react blen yesafnew ytefal(clane endiyaderg)
      setSelectedTask(trimmed); //ahun yemeretkut task screen lay askemtlgni
      router.push({ pathname: '/focusTime', })

    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: color.background }]}>

      <View style={[styles.header, { backgroundColor: color.background }]}>

      </View>
      <View style={styles.inputcontainer}>

      </View>

      <ScrollView style={{ padding: 20 }} contentContainerStyle={{ gap: 20 }} >
        {tasks.map((task, index) => (
          <Pressable
            style={[styles.tasksList, { backgroundColor: color.surface, borderWidth: 1, borderColor: color.outline }]}
            key={index}
            onPress={() => {
              setSelectedTask(task);
              router.push({
                pathname: "/focusTime",
              })
            }}
          >
            <Text style={[styles.taskText1, { color: color.textSecondary }]}>
              {index + 1}
            </Text>

            <Text
              key={index}
              style={[styles.taskText, { color: color.textPrimary }]}
            >
              {task}
            </Text>
          </Pressable>
        ))}
      </ScrollView>




    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  header: {
    padding: 20,
  },
  headerTitle: {
    fontWeight: "bold",
    fontSize: 30,
  },
  headerSubTitle: {
    fontSize: 18,

  },
  inputcontainer: {

    flexDirection: 'row',
    padding: 10,
    gap: 10,

  },
  textinput: {
    flex: 1,
  },


  fabbutton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'white',
    marginLeft: 10,

  },
  fabText: {
    fontSize: 30,
    color: '#fff',
  },
  focusedtaske: {
    margin: 20,
    padding: 10,
    flex: 1,
  },
  focuseTitle: {
    fontWeight: 'bold',
    fontSize: 26,
    marginLeft: 10,
    color: 'white'
  },
  taskText: {
    fontWeight: '600',
    fontSize: 18,
    color: '#fff',
    padding: 10,
  },
  taskText1: {
    fontWeight: '600',
    fontSize: 18,
    color: '#fff',
    padding: 10,
  },
  taskBackground: {
    flex: 1,
    resizeMode: 'cover',
    overflow: 'hidden',
    borderRadius: 20,
    marginTop: 20,
  },
  tasksList: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
  },


});