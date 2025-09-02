import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';

const Favorites = () => {
  const [favorite,setFavorite]=useState([])

  useEffect(()=>{
    const fav = JSON.parse(localStorage.getItem('storefavorite')) || [];
    setFavorite(fav)
  },[])

  const handleRemoveFavorite=(id)=>{
    const update = favorite.filter((item)=> item.id !== id)
    setFavorite(update)
    localStorage.setItem('storefavorite',JSON.stringify(update))
  }

  const handleAddCart=(product)=>{
    const cart = JSON.parse(localStorage.getItem('storecart')) || [];
    const exist = cart.find((item)=> item.id === product.id)
    if(!exist){
      cart.push(product)
      localStorage.setItem('cart', JSON.stringify(cart))

    }
    alert(`${product.name} added to cart`)
  }
  return (
    <div className='mb-5'>
      <h3 className='mb-4'>My Favorite</h3>
      <div className='row g-2'>
        {favorite.length > 0 ?(
          favorite.map((product)=>(
            <div key={product.id} className='col-12 col-md-4 mb-5'>
              <ProductCard product={product} small/>
              <div className='mt-2 d-flex justify-content-between'>
                <button className='btn btn-danger btn-sm'
                onClick={()=>handleRemoveFavorite(product.id)}>
                  <i className='bi bi-trash'></i>Remove
                </button>
                <button className='btn btn-outline-primary btn-sm'
                onClick={()=> handleAddCart(product)}>
                  <i className='bi bi-cart-plus'></i> Add to Cart
                </button>
              </div>
            </div>
          ))
        ):(
          <p className='text-muted text-center my-5 py-5'>No favorite product yet .</p>
        )}
      </div>
    </div>
  )
}

export default Favorites