import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Animated,
} from 'react-native';

const ALL_TASKS = [
  { id: 1, title: 'Утренняя зарядка', reward: 10 },
  { id: 2, title: 'Прочитать 10 страниц', reward: 20 },
  { id: 3, title: 'Выучить 5 слов', reward: 15 },
  { id: 4, title: 'Выпить 2 литра воды', reward: 10 },
  { id: 5, title: 'Сделать растяжку', reward: 15 },
  { id: 6, title: 'Прогулка 20 минут', reward: 20 },
  { id: 7, title: 'Повторить конспект', reward: 25 },
  { id: 8, title: 'Медитация 5 минут', reward: 10 },
  { id: 9, title: 'Убрать рабочее место', reward: 10 },
  { id: 10, title: 'Решить 3 задачи', reward: 30 },
];

const getRandomTasks = (count = 3) => {
  const shuffled = [...ALL_TASKS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map(task => ({
    ...task,
    done: false,
  }));
};

const TaskItem = ({ task, onPress }) => {
  const radiusAnim = useRef(new Animated.Value(12)).current;
  const darkenAnim = useRef(new Animated.Value(0)).current;

  const hoverIn = () => {
    Animated.parallel([
      Animated.timing(radiusAnim, {
        toValue: 24,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(darkenAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const hoverOut = () => {
    Animated.parallel([
      Animated.timing(radiusAnim, {
        toValue: 12,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(darkenAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={!task.done ? hoverIn : undefined}
      onHoverOut={!task.done ? hoverOut : undefined}
    >
      <Animated.View
        style={[
          styles.task,
          task.done && styles.taskDone,
          { borderRadius: radiusAnim },
        ]}
      >
        {!task.done && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.darkenOverlay,
              { opacity: darkenAnim },
            ]}
          />
        )}

        <Text style={styles.taskText}>
          {task.title} (+{task.reward})
        </Text>
      </Animated.View>
    </Pressable>
  );
};

export default function App() {
  const [points, setPoints] = useState(0);
  const [tasks, setTasks] = useState(getRandomTasks());
  const [message, setMessage] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const buttonRadius = useRef(new Animated.Value(16)).current;
  const buttonDarken = useRef(new Animated.Value(0)).current;

  const showMessage = (text) => {
    setMessage(text);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const completeTask = (id) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id === id && !t.done) {
          setPoints(p => p + t.reward);
          showMessage('Задание выполнено');
          return { ...t, done: true };
        }
        return t;
      })
    );
  };

  const newDay = () => {
    setPoints(0);
    setTasks(getRandomTasks());
    setMessage('');
  };

  const buttonHoverIn = () => {
    Animated.parallel([
      Animated.timing(buttonRadius, {
        toValue: 32,
        duration: 250,
        useNativeDriver: false,
      }),
      Animated.timing(buttonDarken, {
        toValue: 1,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const buttonHoverOut = () => {
    Animated.parallel([
      Animated.timing(buttonRadius, {
        toValue: 16,
        duration: 250,
        useNativeDriver: false,
      }),
      Animated.timing(buttonDarken, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Задачник</Text>
        <Text style={styles.points}>Очки: {points}</Text>

        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onPress={() => !task.done && completeTask(task.id)}
          />
        ))}

        <Pressable
          onPress={newDay}
          onHoverIn={buttonHoverIn}
          onHoverOut={buttonHoverOut}
        >
          <Animated.View
            style={[
              styles.newDay,
              { borderRadius: buttonRadius },
            ]}
          >
            <Animated.View
              pointerEvents="none"
              style={[
                styles.darkenOverlay,
                { opacity: buttonDarken },
              ]}
            />
            <Text style={styles.newDayText}>Новый день</Text>
          </Animated.View>
        </Pressable>

        {message !== '' && (
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text style={styles.message}>{message}</Text>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#eae8f0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  container: {
    width: '100%',
    maxWidth: 700,
    backgroundColor: '#f8f5ff',
    borderRadius: 32,
    padding: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  points: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
  },

  task: {
    width: '100%',
    padding: 15,
    backgroundColor: '#fdfdff',
    marginBottom: 10,
    overflow: 'hidden',
  },

  taskDone: {
    backgroundColor: '#c8e6c9',
  },

  taskText: {
    fontSize: 16,
  },

  newDay: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#b08eff',
    width: '100%',
    overflow: 'hidden',
  },

  newDayText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },

  message: {
    marginTop: 15,
    fontSize: 16,
    color: 'green',
    textAlign: 'center',
  },

  darkenOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
});
