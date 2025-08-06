import React from 'react'
import Data from './Data';
import { Link, useParams } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
 function UserDetails() {
 const[searchName]=useSearchParams();
 const name=searchName.get("name");
 const user=Data.filter((user)=>user.name.toLowerCase().includes(name.toLowerCase()));
//    const {userid}= useParams();
//  const  u= Data.find((user)=>user.id===parseInt(userid));
  return (
    user.map((u)=>{
    <div>
      <h1>hello am from UserDetails</h1>
      <p>{u.id}</p>
      <p>{u.name}</p>
      <p>{u.email}</p>
      <p>{u.phone}</p>
      <p>{u.address.street}, {u.address.city}</p>
<Link to="/user">goback</Link>
    </div>
    })
  )
}
export default UserDetails;
