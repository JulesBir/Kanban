import { useState } from 'react';
import './taskForm.css';

function TaskForm(props) {
    return (props.trigger) ? (
        <form className="taskForm">
            <div className="taskForm-inner">
                <button className="closeButton" onClick={() => props.setTrigger(false)}>X</button>
                <h1>Add Task</h1>
                <label className="taskName">Name</label>
                <input type="text" name="taskName" placeholder="Example: Front-end Setup..."></input>
                <br />
                <br />
                <label className="taskDescription">Description</label>
                <input type="text" name="taskDescription" placeholder="Example: The interface the user interacts with..."></input>
                <br />
                <br />
                <label className="taskPriority">Priority</label>
                <input type="select" name="taskPriority"></input>
                <br />
                <br />
                <label className="taskAssignee">Assignee</label>
                <input type="select" name="taskAssignee"></input>
                { props.children }
            </div>
        </form>
    ) : "";
}

export default TaskForm;