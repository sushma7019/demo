import React from "react";
import { Link, useNavigate } from "react-router";
function Home(){
   const myfunc=useNavigate();
   function handle(){
    myfunc("/success")
   }
return (
    <div>
<h2>This is Home page</h2>;

<form onSubmit={handle}>
        <label>Name</label>
    <input type="text" placeholder="Enter the name"/><br/>
        <label>Age</label>
    <input type="text" placeholder="Enter the age"/><br/>
    {/* <Link to="/success"><button type="button">submit</button></Link> */}
    <button>submit</button>
</form>
</div>
)
}
export default Home;