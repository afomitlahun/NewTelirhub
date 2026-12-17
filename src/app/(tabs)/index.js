import { StyleSheet, Text, View, Button, TouchableOpacity, ScrollView, Pressable, Image } from 'react-native';
import { TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useTasks } from '../../contexts/taskContets';
import useTheme from '../../store/useTheme';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Foundation from '@expo/vector-icons/Foundation';
import Entypo from '@expo/vector-icons/Entypo';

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
        <Image source={require('../../../assets/pp.jpg')} style={{ width: 100, height: 100, borderRadius: 50 }} />
        <View style={{ marginLeft: 20, justifyContent: 'center' }}>
          <Text style={{ fontSize: 25, fontFamily: 'bold' }}>Hello,Eden</Text>
          <Text style={{ fontSize: 18 }}>Tailer Shop Owner</Text>
        </View>
      </View>
      <View style={{ padding: 20, borderRadius: 15, marginHorizontal: 20, backgroundColor: color.primary, borderWidth: 1, borderColor: color.outline, flexDirection: 'row', alignItems: 'center', padding: 8, justifyContent: 'space-around' }}>
        <View>
          <Text> Today's income</Text>
          <View style={{ marginTop: 15, flexDirection: 'row', alignItems: 'center' }}><FontAwesome6 name="sack-dollar" size={24} color="black" />
            <Text style={{ marginLeft: 10, fontWeight: 'bold', fontSize: 20 }}>2,500</Text>
          </View>

        </View>



        <View style={{ height: 50, borderWidth: 1, borderColor: color.outline }}></View>
        <View>
          <Text> Pending Orders</Text>
          <View style={{ marginTop: 15, flexDirection: 'row', alignItems: 'center' }}><FontAwesome6 name="shirt" size={24} color="black" />
            <Text style={{ marginLeft: 10, fontWeight: 'bold', fontSize: 20 }}>3</Text>
          </View>

        </View>
      </View>
      <View style={{ marginTop: 20, marginLeft: 15, flexDirection: 'row', alignItems: 'center', paddingRight: 50 }}>
        <Text style={{ fontSize: 25, fontFamily: 'bold', justifyContent: 'space-around' }}>
          Quick Actions
        </Text>
        <Text style={{ fontSize: 19, paddingHorizontal: 105 }}  >See All</Text>
      </View>
      <View style={{marginTop: 20, flexDirection:'row',padding: 4,justifyContent: 'space-around'}}>
        <View style={{ justifyContent: 'space-around', }}>
          <FontAwesome6   name="shirt" size={24} color="black" style={{paddingLeft:20}}/>
           <Text style={{fontSize: 19, fontWeight: 'bold'}}> New oder</Text>
        </View>
        <View style={{ justifyContent: 'space-around', }}>
          <FontAwesome6   name="users" size={24} color={color.primary} style={{paddingLeft:40}}/>
           <Text style={{fontSize: 19, fontWeight: 'bold'}}> Add Customer</Text>
        </View>
      </View>
      
      <View style={{marginTop: 20, flexDirection:'row',padding: 4,justifyContent: 'space-around'}}>
        <View style={{ justifyContent: 'space-around', }}>
          <Foundation name="clipboard-notes" size={24} color="black"  style={{paddingLeft:40}} />
           <Text style={{fontSize: 19, fontWeight: 'bold'}}> View Orders</Text>
        </View>
        <View style={{ justifyContent: 'space-around', }}>
         <Entypo name="bar-graph" size={24} color="black"  style={{paddingLeft:40}}/>
           <Text style={{fontSize: 19, fontWeight: 'bold'}}> Reports</Text>
        </View>
      </View>
      
      <View style={{flexDirection:'row', justifyContent:'space-around',allignItems:'center',marginTop:30}}>
        <Text style={{fontSize:25,fontFamily:'bold'}}>Recent Orders</Text>
        <Text style={{fontSize:19}} >See All</Text>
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
              hello eden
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
    flexDirection: 'row',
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