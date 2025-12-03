
import './App.css';
import UserList from './Components/UserList';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from './Components/PrivateRoute';
import NavUsers from './Components/NavUsers';
import { useState } from 'react';
import Home from './Components/Home';
import Profil from './Components/Profil';
function App() {
  const [auth, setAuth] = useState(false)
  return (
    <div>
      <NavUsers auth={auth} setAuth={setAuth}/>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/ListUsers' element={<PrivateRoute auth={auth}><UserList/></PrivateRoute>} />
        <Route path='/Profil/:id' element={<PrivateRoute auth={auth}><Profil/></PrivateRoute>}/>
      </Routes>
    </div>
  );
}

export default App;
