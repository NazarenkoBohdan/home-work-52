import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, removeTask } from './features/todo/todoSlice';

function App() {
    const [task, setTask] = useState('');
    const tasks = useSelector((state) => state.todo.tasks);
    const dispatch = useDispatch();

    const handleAddTask = () => {
        if (task) {
            dispatch(addTask({ id: Date.now(), text: task }));
            setTask('');
        }
    };

    const handleRemoveTask = (id) => {
        dispatch(removeTask(id));
    };

    return (
        <div className="App">
            <h1>ToDo List</h1>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Add a new task"
            />
            <button onClick={handleAddTask}>Add Task</button>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        {task.text} <button onClick={() => handleRemoveTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;