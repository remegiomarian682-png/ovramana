import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getTasks, saveTasks } from '../api/taskApi';

const TaskContext = createContext(null);

export function toKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function prettyDate(dateKey) {
  if (!dateKey) return '';
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getDeadlineAlerts(tasks, todayKey) {
  const [year, month, day] = todayKey.split('-').map(Number);
  const today = new Date(year, month - 1, day);

  return tasks
    .filter((task) => task.deadline && task.status !== 'Completed')
    .map((task) => {
      const [deadlineYear, deadlineMonth, deadlineDay] =
        task.deadline.split('-').map(Number);
      const deadline = new Date(
        deadlineYear,
        deadlineMonth - 1,
        deadlineDay,
      );
      const days = Math.ceil((deadline - today) / 86400000);

      if (days < 0) {
        const overdueDays = Math.abs(days);
        return {
          task,
          type: 'overdue',
          text: `${overdueDays} day${overdueDays === 1 ? '' : 's'} overdue`,
        };
      }

      if (days <= 3) {
        return {
          task,
          type: days === 0 ? 'today' : 'soon',
          text:
            days === 0
              ? 'Due today'
              : `Due in ${days} day${days === 1 ? '' : 's'}`,
        };
      }

      return null;
    })
    .filter(Boolean);
}

const initialTasks = [
  {
    id: 'starter-1',
    title: 'Review algebra notes',
    description: 'Review chapter examples before the practice session.',
    category: 'Math',
    priority: 'High',
    startDate: toKey(new Date()),
    deadline: toKey(new Date(Date.now() + 86400000)),
    status: 'In Progress',
  },
];

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => getTasks(initialTasks));
  const [selectedDate, setSelectedDate] = useState(() => toKey(new Date()));
  const [viewMonth, setViewMonth] = useState(() => new Date());
  const today = useMemo(() => toKey(new Date()), []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const conflicts = useMemo(() => {
    const groups = new Map();

    tasks
      .filter((task) => task.status !== 'Completed' && task.deadline)
      .forEach((task) => {
        const group = groups.get(task.deadline) || [];
        group.push(task);
        groups.set(task.deadline, group);
      });

    return Array.from(groups.entries())
      .filter(([, group]) => group.length > 1)
      .map(([date, groupedTasks]) => ({ date, tasks: groupedTasks }));
  }, [tasks]);

  const deadlineAlerts = useMemo(
    () => getDeadlineAlerts(tasks, today),
    [tasks, today],
  );

  const addTask = (task) => {
    setTasks((current) => [
      ...current,
      { ...task, id: `${Date.now()}-${Math.random().toString(36).slice(2)}` },
    ]);
  };

  const updateTask = (id, updates) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...updates } : task)),
    );
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const focusDate = (date) => {
    if (!date) return;
    const [year, month] = date.split('-').map(Number);
    setSelectedDate(date);
    setViewMonth(new Date(year, month - 1, 1));
  };

  const value = {
    tasks,
    today,
    conflicts,
    deadlineAlerts,
    selectedDate,
    setSelectedDate,
    viewMonth,
    setViewMonth,
    addTask,
    updateTask,
    deleteTask,
    focusDate,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
}
