import './App.css'
import Home from './components/home/Home'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './components/login/Login'
import { useToken } from './hooks/useToken'

function App() {

  const {token, setToken} = useToken();
  

  if (!token) return <Login setToken={setToken}/>

  return (
    <div className='container-fluid m-0 p-0 d-flex'>
      <Routes>
        <Route path='/' element={<Home setToken={setToken}/>} />
        <Route path='/login' element={<Navigate to="/" replace />} />
        <Route path='*' element={<p className='text-danger'>404, Page Not Found!</p>} />
      </Routes>
    </div>
  )
}

export default App
