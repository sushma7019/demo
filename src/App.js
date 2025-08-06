import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Services from './Services';
import User from './User';
import Data from './Data';
import { Route, Routes } from 'react-router';
import FirstService from './FirstService';
import SecondService from './SecondService';
import ErrorPage from './ErrorPage';
import UserDetails from './UserDetails';
import Success from './Success';
function App() {
  return (
    <div className="App">
    {/* // /* // <div className="App">
    // //   <h1>helloWorld </h1>
       
    // // </div> */} */
    <Navbar/>
    <Routes>
      <Route path='/'element={<Home/>}/>
       <Route path='/about'element={<About/>}/>
       <Route path='/services'element={<Services/>}/>
       <Route path='/user'element={<User/>}>
       <Route index element={<FirstService/>}/>
       <Route path="first" element={<FirstService/>}/>
        <Route path="second" element={<SecondService/>}/>
        
</Route>

 <Route path="/*" element={<ErrorPage/>}/>
 <Route path="/user/:userid"element={<UserDetails/>}/>
 <Route path="success"element={<Success/>}/>
    </Routes>
    </div>
  );
}

export default App;
