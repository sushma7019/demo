import React from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import Data from './Data';
import './App.css';

export default function User() {
  const [searchParams] = useSearchParams();
  const nameQuery = (searchParams.get('name') || '').toLowerCase();
  const filteredData = nameQuery
    ? Data.filter(user => user.name.toLowerCase().includes(nameQuery))
    : Data;

  return (
    <div>
      <h1>Users</h1>
      <div className="card-container">
        {filteredData.map(user => (
          <Link to={`/user/${user.id}`} key={user.id} className="card-link">
            <div className="card">
              <p><strong>ID:</strong> {user.id}</p>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Address:</strong> {user.address.street}, {user.address.city}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
