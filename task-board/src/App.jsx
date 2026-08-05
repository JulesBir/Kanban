import { useState } from 'react';

import './App.css';

function HelloWorld() {
  return (
    <h1>What will we get done today?</h1>
  );
}
function Board() {
  return (
    <div className="board">
      <h1 id="message"> What are we getting done today? </h1>
    </div>
  );
}

function AddButton() {
  return (
    <button>+</button>
  );
}

function ToDo() {
  return (
    <div className="toDo">
      <h1 className="banner"> To Do <AddButton /></h1>
    </div>
  );
}

function InProgress() {
  return (
    <div className="inProgress">
      <h1 className="banner"> In Progress <AddButton /></h1>
    </div>
  );
}

function InReview() {
  return (
    <div className="inReview">
      <h1 className="banner"> In Review <AddButton /></h1>
    </div>
  );    
}

function Done() {
  return (
    <div className="done">
      <h1 className="banner"> Done <AddButton /></h1>
    </div>
  );
}

export default function TaskBoard() {
  return (
    <div>
      <HelloWorld />
      <ToDo />
      <InProgress />
      <InReview />
      <Done /> 
    </div>
  );
}
