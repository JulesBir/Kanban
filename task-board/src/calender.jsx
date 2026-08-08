import { useState } from 'react';
import './App.css';

function Calender() {
  return (
    <div>
        <h1>My Calender</h1>
        <table id="calender">
        <tr>
            <th scope="col">8AM</th>
            <th scope="col">9AM</th>
            <th scope="col">10AM</th>
            <th scope="col">11AM</th>
            <th scope="col">12PM</th>
            <th scope="col">1PM</th>
            <th scope="col">2PM</th>
            <th scope="col">3PM</th>
            <th scope="col">4PM</th>
            <th scope="col">5PM</th>
            <th scope="col">6PM</th>
            <th scope="col">7PM</th>
            <th scope="col">8PM</th>
        </tr>
        <tr>
            <th scope="row">Monday</th>
            <td></td>
        </tr>
        <tr>
            <th scope="row">Tuesday</th>
            <td></td>
        </tr>
        <tr>
            <th scope="row">Wednesday</th>
            <td></td>
        </tr>
        <tr>
            <th scope="row">Thursday</th>
            <td></td>
        </tr>
        <tr>
            <th scope="row">Friday</th>
            <td></td>
        </tr>
        <tr>
            <th scope="row">Saturday</th>
            <td></td>
        </tr>
        <tr>
            <th scope="row">Sunday</th>
            <td></td>
        </tr>
        </table>
    </div>
  );
}

export default Calender;