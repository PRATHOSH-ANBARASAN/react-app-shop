import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const navigate=useNavigate()
  const {register,handleSubmit,watch,formState:{errors}}=useForm()
  const password=watch('password')
  const handleForm =(data)=>{
    console.log(data);
    alert('successfully submit the form')
    const getData=JSON.parse(localStorage.getItem('authdata')||'[]')
    const store=[...getData,data]
    localStorage.setItem('authdata',JSON.stringify(store))
    navigate('/login')
  }
  return (
    <div>
      <div className='d-flex justify-content-center pt-5'>
        <form onSubmit={handleSubmit(handleForm)} action="" className=' bg-dark text-white rounded d-flex flex-column gap-2 p-4'>
          <h5 className='text-center mb-3'>Register Form</h5>
          <div>
            <label htmlFor="" className='form-label'>Name :</label>
            <input type="text" className='form-control'
            {...register('name',{required:'Name is required.!'})}/>
            {errors.name && <p className='text-danger small pt-1'>{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="" className='form-label'>Email :</label>
            <input type="email" className='form-control'
            {...register('email',{required:'Email is required..!'})}/>
            {errors.email && <p className='small text-danger pt-1'>{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="" className='form-label'>Password :</label>
            <input type="password" className='form-control'
            {...register('password',
            {required:'Password is Required.!',
              minLength:{
                value:6,
                required:'Password must be at 6 charater'
              }
            })}/>
            {errors.password && <p className='small text-danger pt-1'>{errors.password.message}</p>}
          </div>
          <div>
            <label htmlFor="" className='form-label'>conform Password :</label>
            <input type="password" className='form-control'
            {...register('cpassword',
            {required:'Confirm Password is required..!',
              validate:(value)=>value===password || 'Password is not match..'
            })}/>
            {errors.cpassword && <p className='small text-danger pt-1'>{errors.cpassword.message}</p>}

          </div>
          <p className='small'>Already have a account ? <a href="/login">login</a> </p>
          <button type='submit' className='btn btn-success'>Register</button>
        </form>
      </div>
    </div>
  )
}

export default Register