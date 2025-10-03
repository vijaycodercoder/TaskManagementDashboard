// Dynamic Task Form Component
// TODO: Implement complex form with React Hook Form

import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { TASK_TYPES, PRIORITIES, BUG_SEVERITIES } from '../api/mockApi';

// TODO: Implement TaskForm component
// Requirements:
// 1. Dynamic fields based on task type
// 2. Form validation with custom rules
// 3. Field arrays for subtasks and acceptance criteria
// 4. Integration with Redux for data and state
// 5. Auto-save functionality
// 6. File attachment simulation

const TaskForm = ({ 
  isOpen, 
  mode, // 'create' or 'edit'
  initialData = null,
  onSubmit,
  onClose,
  users = [],
  projects = [],
  loading = false 
}) => {

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid }
  } = useForm({
    mode: 'onChange',
    defaultValues: initialData || {
      title: '',
      taskType: TASK_TYPES[0],
      priority: PRIORITIES[0],
      projectId: '',
      assigneeId: '',
      description: '',
      dueDate: '',
       subtasks: []
    }
  });
  const { fields: subtaskFields, append: appendSubtask, remove: removeSubtask } = useFieldArray({
    control,
    name: 'subtasks'
  });
    useEffect(() => {
    if (isOpen) {
      reset(initialData || {
        title: '',
        taskType: TASK_TYPES[0],
        priority: PRIORITIES[0],
        projectId: '',
        assigneeId: '',
        description: '',
        dueDate: '',
        subtasks: (initialData && initialData.subtasks) ? initialData.subtasks.map(s => ({ title: s.title || s })) : []

      });
    }
  }, [isOpen, initialData, reset]);

    const selectedProjectId = watch('projectId');
     const filteredUsers = selectedProjectId
    ? users.filter(u => u.projectIds?.includes(selectedProjectId))
    : users;
  // TODO: Setup React Hook Form with useForm hook
  // TODO: Configure defaultValues, validation mode, and form options
  
  // TODO: Setup useFieldArray for subtasks and acceptance criteria
  
  // TODO: Watch task type and project changes for dynamic behavior
  
  // TODO: Filter available users based on selected project
  
  // TODO: Implement auto-save functionality to localStorage
  
  // TODO: Restore form data from localStorage on mount

  // TODO: Render dynamic fields based on task type
  const renderDynamicFields = () => {
    // Switch based on task type to show different fields
    // Bug: severity, stepsToReproduce
    // Feature: businessValue, acceptanceCriteria (array)
    // Enhancement: currentBehavior, proposedBehavior
    // Research: researchQuestions (array), expectedOutcomes
    
    return <div>TODO: Implement dynamic fields</div>;
  };

  if (!isOpen) return null;

  return (
    <div className="task-form-overlay">
      <div className="task-form">
        <div className="task-form-header">
          <h2>{mode === 'create' ? 'Create New Task' : 'Edit Task'}</h2>
          <button onClick={onClose}>×</button>
        </div>

        <form 
          onSubmit={handleSubmit((data) => {
          console.log('Task form submitted:', data);
          onSubmit?.(data); // call parent if provided
           reset({
      title: '',
      taskType: TASK_TYPES[0],
      priority: PRIORITIES[0],
      projectId: '',
      assigneeId: '',
      description: '',
      dueDate: '',
      subtasks: []
    });
})}
        >
          {/* TODO: Implement form fields */}
          
          {/* Basic Fields */}
          <div className="form-group">
             <label>Title *</label>
            <input
              {...register('title', {
                required: 'Title is required',
                minLength: { value: 3, message: 'Minimum 3 characters' }
              })}
              placeholder="Enter task title"
            />
            {errors.title && <p className="error">{errors.title.message}</p>}
            {/* TODO: Add title input with validation */}
          </div>

          <div className="form-group">
            <label>Task Type *</label>
            {/* TODO: Add task type dropdown */}
            <select {...register('taskType', { required: 'Task type is required' })}>
              {TASK_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.taskType && <p className="error">{errors.taskType.message}</p>}
          </div>

          <div className="form-group">
            <label>Priority *</label>
            {/* TODO: Add priority dropdown */}
            <select {...register('priority', { required: 'Priority is required' })}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            {errors.priority && <p className="error">{errors.priority.message}</p>}
          </div>

          <div className="form-group">
            <label>Project</label>
            {/* TODO: Add project dropdown */}
             <select {...register('projectId')}>
              <option value="">-- Select Project --</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Assignee</label>
            {/* TODO: Add assignee dropdown (filtered by project) */}
             <select {...register('assigneeId')}>
              <option value="">-- Select Assignee --</option>
              {filteredUsers.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            {/* TODO: Add description textarea */}
             <textarea
              {...register('description')}
              rows={4}
              placeholder="Task description..."
            />
          </div>

          <div className="form-group">
            <label>Due Date</label>
            {/* TODO: Add date input */}
            <input type="date" {...register('dueDate')} />
          </div>

          {/* Dynamic Fields */}
          {renderDynamicFields()}

          {/* Subtasks */}
        <div className="form-group">
  <label>Subtasks</label>

  {subtaskFields.length === 0 && (
    <p>No subtasks yet. Add one below.</p>
  )}

  {subtaskFields.map((field, index) => (
    <div key={field.id} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
      <input
        placeholder="Enter subtask..."
        {...register(`subtasks.${index}.title`, { required: 'Subtask cannot be empty' })}
        defaultValue={field.title || ''}
        style={{ flex: 1 }}
      />
      <button type="button" onClick={() => removeSubtask(index)}>
        Remove
      </button>
    </div>
  ))}

  <div>
    <button type="button" onClick={() => appendSubtask({ title: '' })}>
      Add Subtask
    </button>
  </div>
</div>


          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={loading || !isValid}>
              {loading ? 'Saving...' : mode === 'create' ? 'Create Task' : 'Update Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;