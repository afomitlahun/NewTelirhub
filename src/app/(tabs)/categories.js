import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import Toast from 'react-native-toast-message';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTasks } from '../../contexts/taskContets';
import { useColors } from '../../contexts/ColorContets';
import { Righteous_400Regular } from '@expo-google-fonts/righteous';

export default function FocusTime() {
  const { colors } = useColors();
  const { setTasks, selectedTask } = useTasks();
  const focusTask = selectedTask;


  const showToast = () => {
    Toast.show({
      type: 'info',
      text1: `you have successfully focused on ${focusTask}`,
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Back button */}
      <TouchableOpacity
        style={styles.backFab}
        onPress={() => {
          router.back();
        }}
      >
        <View style={[styles.backCircle, { backgroundColor: colors.textPrimary + '20' }]}>
          <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
        </View>
        <Text style={{ color: colors.textPrimary, marginLeft: 10, fontSize: 13,fontFamily:Righteous_400Regular }}>
          Focus Session
        </Text>
      </TouchableOpacity>


      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },

  backFab: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 11,
  },
  backCircle: {
    height: 36,
    width: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  timerText: {
    fontSize: 56,
    marginTop: 50,
  },

  focusCard: {
    width: '90%',
    marginTop: 40,
    paddingVertical: 36,
    paddingHorizontal: 20,
    borderRadius: 16,
    justifyContent: 'center',
  },
  subTite: {
    fontSize: 16,
    fontFamily:Righteous_400Regular,
  },
  focusTask: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  timeOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginTop: 30,
    fontFamily:Righteous_400Regular,
  },
  timeOptionsButton: {
    flex: 1,
    height: 48,
    marginHorizontal: 6,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeOptionsText: {
    fontSize: 16,
    fontFamily:Righteous_400Regular,
  },

  startFab: {
    width: '90%',
    height: 52,
    marginTop: 30,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily:Righteous_400Regular,
  },
});