import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchProjects } from './store/projectsSlice';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import TaskList from './components/TaskList';

export default function App() {
  const dispatch = useDispatch();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => { dispatch(fetchProjects()); }, [dispatch]);

  return (
    <div className="container">
      <header>
        <h1>BlueFlow — Task Manager</h1>
      </header>
      <main className="grid">
        <section className="col">
          <h2>Projects</h2>
          <ProjectForm />
          <ProjectList onSelect={setSelectedProject} selectedProject={selectedProject} />
        </section>
        <section className="col">
          <h2>Tasks {selectedProject ? `for: ${selectedProject.name}` : ''}</h2>
          <TaskList project={selectedProject} />
        </section>
      </main>
    </div>
  );
}
