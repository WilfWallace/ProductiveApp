import { deleteGoal } from '@/storage/goals';
import type { Progress } from '@/storage/progress';
import { colors } from '@/styles/global';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

//what gets passed into object
type GoalItemProps = {
  goalId: string; //used to identify goal
  name: string; 
  goal: number; //goal magnitude
  unit: string; 
  per: string;
  onDelete: () => void; //function that runs when goal is deleted, refreshes list of goals
  addProgress: ( //function that stores progress in async storage
    progress: Omit<Progress, 'id' | 'createdAt'>
  ) => Promise<Progress>;
};

export default function GoalItem({
  goalId,
  name,
  goal,
  unit,
  per,
  addProgress,
  onDelete,
}: GoalItemProps) {
    const handleDelete = () => { { //runs when delete button is pressed, deletes goal
      Alert.alert('Delete Goal', 'Are you sure you want to delete this goal?', [
        { text: 'Cancel', style: 'cancel' },
        {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteGoal(goalId);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onDelete();
        },
      },
      ])
    }
  };

  const [progress, setProgress] = useState(''); //holds text typed into the input, starts empty

  const handleAddProgress = async () => { //runs when addprogress is clicked
    const numericProgress = Number(progress); //convert input to a number

    if (!name.trim() || Number.isNaN(numericProgress)) {
      Alert.alert('Error', 'Please enter a valid progress value.');// if goal name is empty or progress isnt a number, show error
      return;
    }

    await addProgress({ //calls addprogress with paramaters goalID and progress, saves to async storage
      goal: goalId,
      progress: numericProgress,
    });

    setProgress(''); //resets form 

  };

  //UI made up of a row of values and a form, updated with delete goal functionality, looks nicer
  return (
    <View style={styles.column}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} >
          <Text style={styles.deleteText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.goalItems}>
          {goal} {unit}/{per}
        </Text>
        <TextInput
          style={[styles.input, styles.rowInput]}
          placeholder="Enter your progress..."
          placeholderTextColor={colors.textSecondary}
          value={progress}
          onChangeText={setProgress}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddProgress}>
          <Text style={styles.buttonText}>Add Progress</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

//GUI
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  goalItems: {
    fontSize: 13,
    color: '#a0a0b0',
    marginTop: 4,
  },
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
  column: {
    flexDirection: 'column',
    gap: 10,
  },
  rowInput: {
    flex: 1,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
    deleteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 8,
    zIndex: 1,
  },
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
    deleteText: {
    color: '#ff4d4d',
    fontSize: 20,
    fontWeight: 'bold',
  },
    editButton: {
    position: 'absolute',
    top: 10,
    right: 20,
    padding: 8,
    zIndex: 1,
  },
    editText: {
    color: '#4fc3f7',
    fontSize: 20,
    fontWeight: 'bold',
  },
});