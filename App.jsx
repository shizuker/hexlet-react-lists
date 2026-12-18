import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const initialTasks = [
  { id: 1, title: 'Прочитать условие', done: true },
  { id: 2, title: 'Проверить список', done: false },
];
let nextId = 3;

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState('');

  function addTask(event) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;
    const task = { id: nextId++, title: text, done: false };
    setTasks(current => [...current, task]);
    setTitle('');
  }

  function toggleTask(id) {
    setTasks(current => current.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  return (
    <main>
      <h1>Список задач</h1>
      <form onSubmit={addTask}>
        <label htmlFor="title">Новая задача</label>{' '}
        <input id="title" value={title} onChange={event => setTitle(event.target.value)} required />{' '}
        <button>Добавить</button>
      </form>
      {tasks.length === 0 ? <p>Список пуст</p> : (
        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <label>
                <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                {task.done ? <s>{task.title}</s> : task.title}
              </label>{' '}
              <button onClick={() => setTasks(current => current.filter(item => item.id !== task.id))}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
