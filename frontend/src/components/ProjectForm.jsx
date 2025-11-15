import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createProject } from '../store/projectsSlice';

export default function ProjectForm() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', description: '', startDate: '', dueDate: '' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name) return alert('Project name required');
    dispatch(createProject(form));
    setForm({ name: '', description: '', startDate: '', dueDate: '' });
  };

  return (
    <form onSubmit={submit} className="card form">
      <input placeholder="Project name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
      <input placeholder="Start date (YYYY-MM-DD)" value={form.startDate} onChange={e=>setForm({...form, startDate:e.target.value})}/>
      <input placeholder="Due date (YYYY-MM-DD)" value={form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})}/>
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})}/>
      <button type="submit">Add Project</button>
    </form>
  );
}
