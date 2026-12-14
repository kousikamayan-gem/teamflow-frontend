import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';
import { addUser} from '../utils/userSlice'
import Notification from '../components/Notification';
import ShimmerUI from '../components/ShimmerUI';

const LoginSignup = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isSubmit, setIsSubmit] = useState(false);
    const [notification, setNotification] = useState(null);
    const user = useSelector((store) => store.user);
    const handleLogin = async() => {
        setIsSubmit(true);
        try {
            const response = await fetch(BASE_URL + '/api/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({email, password})
            });
            const result = await response.json();
            if(!result)
            {
                setNotification({type: "error" ,message: "Login Failed"});
            }
            setIsSubmit(false)
            localStorage.setItem('token', result.token);
            dispatch(addUser(result.user));
            setNotification({type: "success" ,message: "Login Successful!"});
            // console.log('Login successful:', result);
            navigate('/dashboard');
        } catch (error) {
            setNotification({type: "error" ,message: "Login Failed"});
            console.error('Error during login:', error);
        }
    }
    
    const handleSignup = async() => {
        setIsSubmit(true);
        try {
            const data = await fetch(BASE_URL+'/api/user/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({name, email, password})
            });
            const result = await data.json();
            // console.log('Signup details', result);
            if(!result) {
                setNotification({type: "error" ,message: "Signup Failed"});
            }
            setIsSubmit(false);
            setNotification({type: "success" ,message: "Signup Successful!"});
            setIsSignup(false);
        } catch (error) {
            setNotification({type: "error" ,message: "Signup Failed"});
            console.error('Error during signup:', error);
        }
    }
    if(isSubmit && user == null)
    {
        return <ShimmerUI/>
    }
    return (
        <>
      <div className='flex flex-col items-center justify-center h-screen'>
          {!isSignup && (
              <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                  <legend className="fieldset-legend">Login</legend>

              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

              <button className="btn btn-neutral mt-4" onClick={handleLogin}>Login</button>
              <p className='text-red-500 p-2 m-auto' onClick={()=> setIsSignup(true)}>New User? <span className='link link-primary'>SignUp</span></p>
          </fieldset>)}
          {isSignup && (
              <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                  <legend className="fieldset-legend">SignUp</legend>
                  <label className="label">Name</label>
                  <input type="text" className="input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />

              <label className="label">Email</label>
              <input type="email" className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

              <label className="label">Password</label>
              <input type="password" className="input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

              <button className="btn btn-neutral mt-4" onClick={handleSignup}>SignUp</button>
              <p className='text-red-500 p-2 m-auto' onClick={()=> setIsSignup(false)}>Already have an account? <span className='link link-primary'>Login</span></p>
          </fieldset>)}
          
      </div>
      {notification && (<Notification type={notification.type} message={notification.message} onClose={()=> setNotification(null)} />)}
      </>
  )
}

export default LoginSignup;