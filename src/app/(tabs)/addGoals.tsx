import { addGoal } from '@/storage/goals';
import { colors, globalStyles } from '@/styles/global';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function AddGoalsScreen() {
  const [name, setName] = useState('');//creates an array name that starts offf empty and updates using setName
  const [goal, setGoal] = useState(''); //creates an array goals that starts offf empty and updates using setGoals
  const [unit, setUnit] = useState('');//creates an array unit that starts offf empty and updates using setUnit
  const [per, setPer] = useState('');//creates an array per that starts offf empty and updates using setPer

  const handleAddGoal = async () => { //runs when user presses add goal
    if (!name || !goal) {
      Alert.alert('Error', 'Please enter a goal name and magnitude.'); //displays message if dont enter goal name and magnitude field
      return;
    }//I should check for week and day here

    if (per !== 'day' && per !== 'week' && per !== 'Day' && per !== 'Week') {
      Alert.alert('Error', 'Please enter day or week for the period.');
      return;
    }//needed to validate immediately so user can re-enter values

    if (isNaN(Number(goal))) {
      Alert.alert('Error', 'Please enter a valid number for the goal magnitude.');
      return;
    }//needed to validate immediately so user can re-enter values

    await addGoal({ //calls add goal with these paramaters to be written to storage
      name,
      goal: Number(goal),
      unit,
      per,
    });

    setName(''); //reset the form fields
    setGoal('');
    setUnit('');
    setPer('');

    Alert.alert('Success', 'Goal added successfully!');

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    router.replace('/');
  };

  //UI set up as a form onchangetexts calls set function and onpress calls handleADDGoal function
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Goal</Text>

      <TextInput
        style={styles.input}
        placeholder='Goal name'
        placeholderTextColor={colors.textSecondary}
        value={name}
        onChangeText={setName}
      />


      <TextInput
        style={styles.input}
        placeholder='Goal magnitude (2, 10, etc)'
        placeholderTextColor={colors.textSecondary}
        keyboardType='numeric'
        value={goal}
        onChangeText={setGoal}
      />
      <TextInput
        style={styles.input}
        placeholder='Unit (times, pages, minutes, etc)'
        placeholderTextColor={colors.textSecondary}
        keyboardType='default'
        value={unit}
        onChangeText={setUnit}
      />
      <TextInput
        style={styles.input}
        placeholder='Per (day/week)'
        placeholderTextColor={colors.textSecondary}
        keyboardType='default'
        value={per}
        onChangeText={setPer}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddGoal}>
        <Text style={styles.buttonText}>Add Goal</Text>
      </TouchableOpacity>
    </View>
  );
}

//design
const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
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
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});