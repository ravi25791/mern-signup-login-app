import { Route, Routes , Navigate } from 'react-router';
import './App.css';
import Login from './pages/Login';
import SignIn from './pages/SignIn';
import Home from './pages/Home';
import { useState } from 'react';
import RefreshHandler from './RefreshHandler';

function App() {
  const [isAuthenticate,setIsAuthenticate] = useState(false)

  const PrivateRoute = ({element})=>{
    return isAuthenticate ? element : <Navigate to='/login'></Navigate>
  }

  return (
    <div className="App">
    <RefreshHandler setIsAuthenticate={setIsAuthenticate} />
    <Routes>
      <Route path='/login' element={<Login />}></Route>
      <Route path='/signin' element={<SignIn />}></Route>
      <Route path='/home' element={<PrivateRoute element={<Home />} />}></Route>
    </Routes>
    </div>
  );
}

export default App;
