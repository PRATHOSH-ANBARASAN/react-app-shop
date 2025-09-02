import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Auth/AuthContext'
const Login = () => {

  const navigate=useNavigate()
  const{ register,handleSubmit,formState:{errors} }=useForm()
  const {setIsLogged}=useAuth()

  const onLogin=(data)=>{
    const loginstore=JSON.parse(localStorage.getItem('authdata')||'[]')
    const isMatch=loginstore.find(user=>user.email== data.email && user.password == data.password)
    if(isMatch){
      alert('successfully Login')
      setIsLogged(true)
      navigate('/')
    }else{
      alert('Not Match the data..!')
    }
  }

  return (
    <div className='d-flex justify-content-center text-white'>
      <form action="" onSubmit={handleSubmit(onLogin)} className='bg-dark rounded shadow p-4'>
        <h3 className=' text-center mb-3'>Login </h3>
        <div>
          <label htmlFor="" className='form-label'>Email :</label>
          <input type="text" className='form-control'
          {...register('email',{required:'Email is Required..!'})}/>

          {errors.email && <p className='small text-danger pt-1'>{errors.email.message}</p>}
        </div>
         <div>
          <label htmlFor="" className='form-label'>Password :</label>
          <input type="password" className='form-control'
          {...register('password',{required:'Password is Required..!'})}/>

          {errors.email && <p className='small text-danger pt-1'>{errors.email.message}</p>}
        </div>
        <p className='small mt-2'>New User ? <a href="/register">register</a></p>
        <button type="submit" className='btn btn-success'>Login</button>
      </form>
    </div>
  )
}

export default Login