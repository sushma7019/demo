import React from "react";
import { Link} from "react-router";
import { Outlet } from "react-router-dom";

function Services(){
return (
    <div>
<h2>This is services page</h2>
<Link to="first"><li>firstservice</li></Link>
<Link to="second"><li>secondservice</li></Link>
<Outlet/>
</div>
)
}
export default Services;