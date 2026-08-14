import { useState, useEffect } from 'react';
import { supabase } from './supabase-client';
import './App.css';
import './calender.jsx'
import Form from './taskForm.jsx'
import TaskForm from './taskForm.jsx';
import Calender from './calender.jsx';

function TopBanner() {
  return (
    <div className="header">
      <h1>KANTAMA</h1>
    </div>
  );
}

function Message() {
  return (
    <h1 id="welcomeMessage">What will we get done today?</h1>
  );
}

function AddButton() {
  const [buttonPopup, setButtonPopup] = useState(false);

  return (
    <>
      <button className="addButton" onClick={() => setButtonPopup(true)}>+</button>
      <TaskForm trigger={buttonPopup} setTrigger={setButtonPopup} />
    </>
  );
}

function ToDo() {
  return (
    <div className="column">
      <h1 className="banner"> To Do <AddButton /></h1>
    </div>
  );
}

function InProgress() {
  return (
    <div className="column">
      <h1 className="banner"> In Progress <AddButton /></h1>
    </div>
  );
}

function InReview() {
  return (
    <div className="column">
      <h1 className="banner"> In Review <AddButton /></h1>
    </div>
  );    
}

function Done() {
  return (
    <div className="column">
      <h1 className="banner"> Done <AddButton /></h1>
    </div>
  );
}

function Search() {
  return (
    <div className="searchBar">
      <input type="text" name="search" placeholder="Search a task"/>
      <button className="searchButton">&#x1F50D;</button>
    </div>
  );
}



export default function TaskBoard() {
  return (
    <div>
      <TopBanner/>
      <Message />
      <div>
        <Search />
        <ToDo />
        <InProgress />
        <InReview />
        <Done /> 
      </div>
    </div>
  );
}
