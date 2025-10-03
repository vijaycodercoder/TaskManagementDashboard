// Main Dashboard Component
// TODO: Implement the main container component

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import FilterBar from './FilterBar';
import { mockApi } from '../api/mockApi';
// TODO: Import selectors and actions
// import { 
//   selectAllTasks,
//   selectFilteredTasks,
//   selectTaskFormState,
//   selectUsers,
//   selectProjects,
//   selectFilters,
//   selectLoading,
//   selectErrors
// } from '../store/selectors';

// import {
//   fetchTasksRequest,
//   createTaskRequest,
//   updateTaskRequest,
//   deleteTaskRequest,
//   openTaskForm,
//   closeTaskForm,
//   setFilters
// } from '../store/actions';

const TaskDashboard = () => {
  const dispatch = useDispatch();
const [users, setUsers] = useState([]);
const [projects, setProjects] = useState([]);
useEffect(() => {
  const loadUsersAndProjects = async () => {
    try {
      const [userRes, projectRes] = await Promise.all([
        mockApi.fetchUsers(),
        mockApi.fetchProjects(),
      ]);
      setUsers(userRes.data);
      setProjects(projectRes.data);
    } catch (err) {
      console.error('Error loading users/projects:', err);
    }
  };
  loadUsersAndProjects();
}, []);
  const [taskForm, setTaskForm] = useState({
    isOpen: false,
    mode: 'create', // 'create' | 'edit'
    taskId: null
  });
const [filters, setFilters] = useState({
  projectId: null,
  assigneeId: null,
  status: 'all',
  taskType: 'all',
  search: ''
});
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  // TODO: Connect to Redux state using useSelector
  
  // TODO: Fetch initial data on component mount
  
  // TODO: Refetch tasks when filters change

  // TODO: Implement event handlers
  const handleCreateTask = () => {
    // TODO: Dispatch open form action for create mode
        setTaskForm({ isOpen: true, mode: 'create', taskId: null });

  };

  const handleEditTask = (taskId) => {
    // TODO: Dispatch open form action for edit mode
      setTaskForm({ isOpen: true, mode: 'edit', taskId });
  };

  const handleDeleteTask = async (taskId) => {
    // TODO: Show confirmation and dispatch delete action

     const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  // ask for confirmation
  const confirmed = window.confirm("Are you sure you want to delete this task?");
  if (!confirmed) return;

  try {

    await mockApi.deleteTask(taskId);
    setTasks(prev => prev.filter(t => t.id !== taskId));
  } catch (err) {
    console.error('Delete failed:', err);
    alert(err.message || 'Failed to delete task. Please try again.');
  }
  };

  const handleFormSubmit = async  (formData) => {
    // TODO: Dispatch create or update action based on form mode
     try {
    if (taskForm.mode === 'create') {
      const response = await mockApi.createTask(formData);
      setTasks((prev) => [response.data, ...prev]);
    } else {
      const response = await mockApi.updateTask(taskForm.taskId, formData);
      setTasks((prev) =>
        prev.map((t) => (t.id === taskForm.taskId ? response.data : t))
      );
    }
    handleFormClose(); 
  } catch (err) {
    console.error('Error saving task:', err.message);
    alert(err.message || 'Something went wrong while saving the task.');
  }
  };

  useEffect(()=>{
console.log('tasks',tasks)
  },[tasks])


  const handleFormClose = () => {
    // TODO: Dispatch close form action and clear localStorage
        setTaskForm((s) => ({ ...s, isOpen: false, taskId: null }));
  };

useEffect(() => {
  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await mockApi.fetchTasks(filters);
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  loadTasks();
}, [filters]);

  
  const handleFiltersChange = (newFilters) => {
    // TODO: Dispatch filter change action
    console.log('newFilters',newFilters)
      setFilters(newFilters);
  };

  return (
    <div className="task-dashboard">
      <header className="dashboard-header">
        <h1>Task Management Dashboard</h1>
        <button 
          className="create-task-btn"
          onClick={handleCreateTask}
        >
          + Create Task
        </button>
      </header>

      {/* TODO: Show error messages */}
      {/* {errors.tasks && (
        <div className="error-banner">
          Error: {errors.tasks}
        </div>
      )} */}

      <FilterBar
        filters={filters}
        projects={projects}
        users={users}
        onFiltersChange={handleFiltersChange}
      />

      <TaskList
        tasks={tasks}
        // loading={loading.tasks}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
      />

      <TaskForm
        isOpen={taskForm.isOpen}
        mode={taskForm.mode}
        initialData={taskForm.taskId ? tasks.find(t => t.id === taskForm.taskId) : null}
        users={users}
        projects={projects}
        // loading={loading.tasks}
        onSubmit={handleFormSubmit}
        onClose={handleFormClose}
      />
    </div>
  );
};

export default TaskDashboard;