import React from 'react';

const UserCard = (props) => {
  return (
    <div className="user-card">
      <h3>Name: {props.name}</h3>
      <p><strong>Email:</strong> {props.email}</p>
      <p><strong>City:</strong> {props.city}</p>
      <p><strong>Age:</strong> {props.age}</p>
      <p><strong>Phone:</strong> {props.ph}</p>
    </div>
  );
};

export default UserCard;