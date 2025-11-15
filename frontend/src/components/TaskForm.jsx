import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask } from '../store/tasksSlice';

export default function TaskForm({ projectId }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title) return;
    dispatch(createTask({ title, projectId }));
    setTitle('');
  };

  return (
    <form onSubmit={submit} className="card form">
      <input placeholder="New task title" value={title} onChange={e=>setTitle(e.target.value)} />
      <button type="submit">Add Task</button>
    </form>
  );
}
