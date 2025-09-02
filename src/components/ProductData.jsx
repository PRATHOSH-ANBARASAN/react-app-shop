import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductCard from './ProductCard'

const ProductData = () => {
  const {id}=useParams()
  const navigate = useNavigate()
  const [product, setProduct]= useState(null)
  
  useEffect(()=>{
    const saveProduct = JSON.parse(localStorage.getItem('selectProduct'))
    if(saveProduct && saveProduct.id.toString() === id){
      setProduct(saveProduct)
    }
  },[id])

  if(!product){
    return <p className='text-center my-5'>Product not found.</p>
  }

  const handleAddFavorite=()=>{
    const fav =JSON.parse(localStorage.getItem('storefavorite')) || [];
    const exist = fav.some((p)=>p.id === product.id)
    if(!exist) {
      fav.push(product);
      localStorage.setItem('storefavorite',JSON.stringify(fav))
      alert('Add to favorites!')
    } else{
      alert('Already in favorites!')
    }
  }

  const handleAddCart=()=>{
    const cart = JSON.parse(localStorage.getItem('storecart')) || []
    const exist = cart.some((p)=>p.id === product.id)
    if (!exist){
      cart.push(product)
      localStorage.setItem('storecart',JSON.stringify(cart))
      alert('Add to cart!')
    } else {
      alert('Already in cart!')
    }
  }

  const handleOrderNow=()=>{
    localStorage.setItem('orderProduct',JSON.stringify(product))
    navigate('/payment')
    
  }
  return (
    <div className='mb-4'>
        <h2 className='text-center '>{product.name}</h2>
        <div className='mx-auto my-5 w-50 text-center shadow rounded '>
          <ProductCard product={product} showActive={false}/>
        </div>

        <p>{product.description || 'No description .'}</p>

        <div className=' d-flex justify-content-center gap-5 my-3 text-center '>
          <button className='btn btn-warning' onClick={handleAddFavorite} >
            <i className='bi bi-heart'></i> Add to Favorites
          </button>
          <button className='btn btn-primary' onClick={handleAddCart} >
            <i className='bi bi-cart'></i> Add to Cart
          </button>
          <button className='btn btn-success' onClick={handleOrderNow} >
            <i className='bi bi-bag-check'></i> Order Now 
          </button>
        </div>
    </div>
  )
}

export default ProductData