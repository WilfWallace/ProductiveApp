import { getProgressFor } from '@/storage/progress';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type WeekBoxProps = {
  value: string;
  color: string;
  goalID: string;
  pos: number;   // 0 = this week, 1 = last week, etc
  goal: number;
};

export default function WeekBox({
  value,
  color,
  goalID,
  pos,
  goal
}: WeekBoxProps) {

  // --- DATE CALCULATION ---
  const today = new Date();
  const day = today.getDay();               // 0 = Sunday
  const adjustedDay = (day + 6) % 7;        // Monday = 0, Sunday = 6

  // Start of this week (Monday)
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - adjustedDay);

  // Box week = startOfWeek minus pos weeks
  const boxWeekStart = new Date(startOfWeek);
  boxWeekStart.setDate(startOfWeek.getDate() - pos * 7);

  const boxDateString = boxWeekStart.toISOString().split('T')[0];

  // --- PROGRESS STATE ---
  const [progressByDay, setProgressByDay] = useState<number[]>([]);

  const loadWeeklyProgress = async () => {
    const results: number[] = [];

    // Fetch 7 days for this week
    for (let i = 0; i < 7; i++) {
      const d = new Date(boxWeekStart);
      d.setDate(boxWeekStart.getDate() + i);

      const data = await getProgressFor(goalID, d.toISOString().split('T')[0]);
      results.push(Number(data[0]?.progress ?? 0));
    }

    setProgressByDay(results);
  };

  useFocusEffect(
    useCallback(() => {
      loadWeeklyProgress();
    }, [goalID, pos, boxDateString])
  );

  // --- WEEKLY TOTAL ---
  const weeklyTotal = progressByDay.reduce((a, b) => a + b, 0);
  const displayText = String(weeklyTotal);

  // --- COLOUR GRADING ---
  let cardColor = color;
  const ratio = weeklyTotal / goal;

  switch (true) {
    case ratio >= 1.0:   cardColor = '#006400'; break;
    case ratio >= 0.875: cardColor = '#2E5A00'; break;
    case ratio >= 0.75:  cardColor = '#556B00'; break;
    case ratio >= 0.625: cardColor = '#8A7A00'; break;
    case ratio >= 0.5:   cardColor = '#CD8500'; break;
    case ratio >= 0.375: cardColor = '#B85C00'; break;
    case ratio >= 0.25:  cardColor = '#A23A00'; break;
    case ratio >= 0.125: cardColor = '#880000'; break;
    default:             cardColor = color;
  }

  return (
    <View style={[styles.card, { backgroundColor: cardColor }]}>
      <Text style={styles.value}>{displayText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#16213e',
    borderRadius: 4,
    padding: '1%',
    width: '40%',
    aspectRatio: 8,
    marginTop: 5,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  value: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D0D0D0',
    marginTop: 4,
  },
});