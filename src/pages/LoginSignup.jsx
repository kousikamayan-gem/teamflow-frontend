import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constants';
import { addUser} from '../utils/userSlice'

const LoginSignup = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((store) => store.user);
    const handleLogin = async() => {
        try {
            const response = await fetch(BASE_URL + '/api/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({email, password})
            });
            const result = await response.json();
            localStorage.setItem('token', result.token);
            dispatch(addUser(result.user));
            // console.log('Login successful:', result);
            navigate('/dashboard');
        } catch (error) {
            console.error('Error during login:', error);
        }
    }
    const handleSignup = async() => {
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
            setIsSignup(false);
        } catch (error) {
            console.error('Error during signup:', error);
        }
    }
    return (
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
  )
}

export default LoginSignup;