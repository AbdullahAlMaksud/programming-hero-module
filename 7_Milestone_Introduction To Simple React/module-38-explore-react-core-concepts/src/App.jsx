import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './Todo'
import Actor from './Actor'
import Singer from './Singer'
import BookStore from './BookStore'

function App() {
  const actors = ['Sakib', 'Takib', 'Akib', 'Bakib', 'Nakib']
  const singers = [
    {id:1, name: 'Dr. Mahfuzur Rahman', age: 68},
    {id:2, name: 'Eva Rahman', age: 18},
    {id:3, name: 'Shuvro Dev', age: 28},
    {id:4, name: 'Pritom Blah', age: 48},
  ]

  const books = [
    {id: 1, name:'Physics', price: 120},
    {id: 2, name:'Chemistry', price: 20},
    {id: 3, name:'Bangla', price: 320},
    {id: 4, name:'English', price: 60},
    {id: 5, name:'None', price: 100},
  ]

  return (
    <>
      <h3>Vite + React</h3>
      <BookStore books={books}></BookStore>

    {
      singers.map(singer => <Singer singer={singer}></Singer>)
    }

      <Actor name={'Bappa Raz'}></Actor>
      {
        actors.map(actor =><Actor name={actor}></Actor>)
      }

      {/* <Todo
        task='Learn React'
        isDone={true}></Todo>
      <Todo 
      task='Explore Core Consepts' 
      isDone={false}></Todo>
      <Todo task='Try JSX' isDone={true}></Todo> */}
      {/* <Device name="Laptop" price="5500"></Device>
      <Device name="Mobile" price="1700"></Device>
      <Device name="Watch" price="3000"></Device>
      <Device></Device>
      <Person></Person>
      <Student grade="7" score="99"></Student>
      <Student grade={12} score={56}></Student>
      <Student></Student>
      <Developer></Developer> */}
    </>
  )
}

function Device(props) {
  console.log(props)
  return <h2>This device: {props.name} Price: {props.price}</h2>
}

function Person() {
  const age = 25;
  const money = 20;
  const person = { name: 'Maksud', age: 12 }
  return <h3>I'm a {person.name}. Age: {person.age}. I have Only {age + money} Taka.</h3>
}

const { grade, score } = { grade: '7', score: '99' }
function Student({ grade = 1, score = 0 }) {
  console.log(grade, score)
  return (
    <div className='student'>
      <h3>This is a student</h3>
      <p>Class: {grade}</p>
      <p>Score: {score}</p>
    </div>
  )
}

function Developer() {
  const developerStyle = {
    margin: '20px',
    padding: '20px',
    border: '2px solid purple',
    borderRadius: '10px'
  }
  return (
    <div style={developerStyle}>
      <h5>Devo Devo</h5>
      <p>Coding: </p>
    </div>
  )
}

export default App
