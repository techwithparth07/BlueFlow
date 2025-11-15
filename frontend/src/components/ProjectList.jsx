import React from 'react';
import { useSelector } from 'react-redux';

export default function ProjectList({ onSelect, selectedProject }) {
  const { items = [], status } = useSelector(state => state.projects);

  if (status === 'loading') return <div>Loading projects...</div>;

  return (
    <div className="list card">
      {items.length === 0 && <div>No projects yet</div>}
      {items.map(p => (
        <div key={p.id} className={`list-item ${selectedProject?.id === p.id ? 'active' : ''}`} onClick={() => onSelect(p)}>
          <div className="title">{p.name}</div>
          <div className="meta">
            <small>{p.status}</small>
            <small>{p.startDate ? p.startDate.slice(0,10) : ''} → {p.dueDate ? p.dueDate.slice(0,10) : ''}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
