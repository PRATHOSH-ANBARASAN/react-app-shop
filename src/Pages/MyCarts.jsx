import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MyCarts = () => {
  const [cartItem, setCartItem] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('storecart')) || []
    setCartItem(cart)
  }, [])

  const removeFromCart = (id) => {
    const updateCart = cartItem.filter((item) => item.id !== id)
    setCartItem(updateCart)
    localStorage.setItem('storecart', JSON.stringify(updateCart))
  }

  const clearCart = () => {
    setCartItem([])
    localStorage.removeItem('storecart')
  }

  //  total price
  const totalPrice = cartItem.reduce((acc, item) => acc + (item.price || 0), 0)

  const handleOrderNow=()=>{
    if(cartItem.length>0){
      localStorage.setItem('orderProduct',JSON.stringify(
        {name:'Your Cart Item',
          price: totalPrice,
          item: cartItem
        }))
        navigate('/payment')
    }
  }

  return (
    <div>
      <h3 className='mb-5 fw-semibold'>MyCarts</h3>

      {cartItem.length > 0 ? (
        <div>
          <div className='row'>
            {cartItem.map((item) => (
              <div key={item.id} className='col-md-6 col-lg-4'>
                <div className='card h-100 shadow-sm'>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='card-img-top'
                    style={{
                      objectFit: 'contain',
                      height: '150px',
                      width: '100%',
                    }}/>
                  <div className='card-body'>
                    <h5 className='card-title'>{item.name}</h5>
                    <p className='card-text'>
                      Price :{' '}
                      <strong className='text-success'>Rs.{item.price}</strong>
                    </p>
                    <button className='btn btn-danger btn-sm'
                      onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className='d-flex justify-content-between align-items-center my-4'>
            <h4>
              Total : <span className='text-dark fw-bolder'>Rs.{totalPrice}</span>
            </h4>
            <button className='btn btn-success' onClick={handleOrderNow}>
              <i className='bi bi-bag-check'></i> Order Now
            </button>
          </div>

          <div className='text-center my-5' >
            <button className='btn btn-outline-danger' onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      ) : (
        <div className='text-center my-5 py-5'>
          <p className='text-muted'>Your cart is empty. Please add products.</p>
          <button className='btn btn-primary' onClick={() => navigate('/')}>
            Show Products
          </button>
        </div>
      )}
    </div>
  )
}

export default MyCarts
