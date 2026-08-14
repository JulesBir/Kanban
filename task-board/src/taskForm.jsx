import { useState, useEffect } from 'react';
import './taskForm.css';
import { supabase } from './supabase-client';

function SubmitButton() {
  return (
    <div className="submitButton-div">
      <button type="submit" className='submitButton'>SUBMIT</button>
    </div>
  );
}

function TaskForm(props) {
    
    const [newTask, setNewTask] = useState([])

    useEffect (() => {
        getTask()
    }, [])

    async function getTask() {
        const { data, error } = await supabase.from('Tasks').select()
        
        if (error) {
            console.error("Error reading task: ", error.message)
            return
        }

        setTasks(data)
    }

    const handleSubmit = async() => {
        e.preventDefault()

        const {error} = await supabase.from("Tasks").insert({newTask}).single()

        if (error) {
            console.error("Error Adding task")
            return
        }

        setNewTask({taskName: "", taskDescription: "", status: "", priority: "", assignee: "", dueDate: ""});
        console.log("Task added to database:", data);
    };

    return (props.trigger) ? (
        <form onSubmit={handleSubmit} className="taskForm">
            <div className="taskForm-inner">
                <button className="closeButton" onClick={() => props.setTrigger(false)}>X</button>
                <h1>Add Task</h1>
                <label className="taskName">Name</label>
                <input 
                    type="text" 
                    name="taskName" 
                    placeholder="Example: Front-end Setup..."
                    onChange={(e) => setNewTask((prev) => ({ ...prev, taskName: e.target.value}))
                    } 
                />
                <br />
                <br />
                <label className="taskDescription">Description</label>
                <input 
                    type="text" 
                    name="taskDescription" 
                    placeholder="Example: The interface the user interacts with..."
                    onChange={(e) => setNewTask((prev) => ({ ...prev, taskDescription: e.target.value}))
                    }
                />
                <br />
                <br />
                <label className="priority">Priority</label>
                <select
                    className="priority-drop"
                    name="priority"
                    onChange={(e) => setNewTask((prev) => ({ ...prev, priority: e.target.value }))}
                >
                    <br />
                    <br />
                    <option className="Low">Low</option>
                    <option className="Medium">Medium</option>
                    <option className="High">High</option>
                </select>
                <br />
                <br />
                <label className="assignee">Assignee</label>
                <input 
                    type="select" 
                    name="assignee"
                    onChange={(e) => setNewTask((prev) => ({ ...prev, assignee: e.target.value}))
                }
                />
                <br />
                <br />
                <label className="dueDate">Due</label>
                <input 
                    type="date" 
                    name="dueDate"
                    onChange={(e) => setNewTask((prev) => ({ ...prev, dueDate: e.target.value}))
                }
                />
                { props.children }
                <br />
                <br />
                <SubmitButton />
            </div>
        </form>
    ) : "";
}

export default TaskForm;