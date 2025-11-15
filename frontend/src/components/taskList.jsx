import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, updateTask } from '../store/tasksSlice';
import TaskForm from './TaskForm';

export default function TaskList({ project }) {
  const dispatch = useDispatch();
  const { items = [], status } = useSelector(s => s.tasks);

  useEffect(() => {
    dispatch(fetchTasks(project ? project.id : undefined));
  }, [dispatch, project]);

  if (!project) return <div>Select a project to view tasks</div>;
  if (status === 'loading') return <div>Loading tasks...</div>;

  const toggleStatus = (task) => {
    const next = task.status === 'Done' ? 'Pending' : (task.status === 'Pending' ? 'On-Progress' : 'Done');
    dispatch(updateTask({ id: task.id, data: { status: next } }));
  };

  return (
    <div>
      <TaskForm projectId={project.id} />
      <div className="list card">
        {items.filter(t => t.projectId === project.id).length === 0 && <div>No tasks yet</div>}
        {items.filter(t => t.projectId === project.id).map(task => (
          <div key={task.id} className="list-item">
            <div className="title">{task.title}</div>
            <div className="meta">
              <small>{task.status}</small>
              <button onClick={() => toggleStatus(task)}>Toggle</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
