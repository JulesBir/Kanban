import { useState } from 'react';
import './App.css';

function Message() {
  return (
    <h1 id="welcomeMessage">What will we get done today?</h1>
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
    <button className="addButton" >+</button>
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
