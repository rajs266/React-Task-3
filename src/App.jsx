import React from 'react';
import './App.css';
import UserCard from './UserCard';

export default function App() {
  const users = [
    { id: 1, name: "Rajkumar", email: "rajkumars@thestackly.com", city: "Erode", age: 28, ph: "9677333466" },
    { id: 2, name: "Muthu", email: "muthu@gmail.com", city: "Coimbatore", age: 25, ph: "9876543210" },
    { id: 3, name: "Kaviraj", email: "kaviraj@gmail.com", city: "Madurai", age: 22, ph: "9876543211" },
    { id: 4, name: "Kumar", email: "kumar@gmail.com", city: "Salem", age: 30, ph: "9876543212" },
    { id: 5, name: "Karthi", email: "karthi@gmail.com", city: "Trichy", age: 24, ph: "9876543213" }
  ];

  return (
    <div className="container">
      <h1>Team Members List</h1>
      
      {users.map((user) => (
        <UserCard 
          key={user.id} 
          name={user.name} 
          email={user.email} 
          city={user.city} 
          age={user.age} 
          ph={user.ph} 
        />
      ))}
    </div>
  );
}