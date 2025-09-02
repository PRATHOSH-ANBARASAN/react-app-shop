import React, { useEffect, useState } from 'react'

const Payment = () => {
  const [product,setProduct] = useState(null)
  const [paymentMethod,setPaymentMethod]=useState('card')
  useEffect(()=>{
    const orderproduct = JSON.parse(localStorage.getItem('orderProduct') );
    if (orderproduct){
      setProduct(orderproduct)
    }
  },[])

  if(!product){
    return <p className='text-center mt-5'>No Product Selected for Payment</p>
  }
  return (
    <div className='mb-4'>
      <h2 className="mb-4 text-center fw-bold">
        <i className="bi bi-credit-card-2-front-fill text-primary me-2"></i>
        Payment Page
      </h2>

      {/* product */}
      <div className='card mb-4 p-3 shadow-lg border-0 rounded-4'>
        <h4>{product.name}</h4>
        <h5>Price :{" "}
          <span className='text-success  h3'>{product.price || 'N/A'}</span>
        </h5>
      </div>

    {/* Payment Method */}
    <div className='card mb-4 p-3 shadow-sm border-0 rounded-4'>
      <h5 className='mb-3 pt-2 fw-bold text-center'>Select the Payment Method</h5>
      <div className='d-flex gap-3 flex-wrap'>
        <button type='button'
        className={`btn rounded-pill px-4 fw-semibold 
        ${paymentMethod === 'card' ?
          'btn-primary shadow':'btn-outline-primary'
        }`} onClick={()=>setPaymentMethod('card')}>
          <i className="bi bi-credit-card-2-front-fill me-2"></i> Card
        </button>

         <button type='button'
        className={`btn rounded-pill px-4 fw-semibold 
        ${paymentMethod === 'upi'?
          'btn-success shadow':'btn-outline-success'
        }`} onClick={()=>setPaymentMethod('upi')}>
          <i className="bi bi-upc-scan me-2"></i> UPI
        </button>

         <button type='button'
        className={`btn rounded-pill px-4 fw-semibold 
        ${paymentMethod === 'atm'?
          'btn-secondary shadow':'btn-outline-secondary'
        }`} onClick={()=>setPaymentMethod('atm')}>
          <i className="bi bi-person-vcard-fill me-2"></i> Card
        </button>
      </div>
    </div>

     {/* Conditional Payment Forms */}
      {paymentMethod === "card" && (
        <form className="card p-4 shadow-sm border-0 rounded-4">
          <div className="mb-3">
            <label className="form-label fw-semibold">Card Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="1234 5678 9012 3456"
            />
          </div>
          <div className="row">
            <div className="mb-3 col-md-6">
              <label className="form-label fw-semibold">Expiry Date</label>
              <input
                type="text"
                className="form-control"
                placeholder="MM/YY"
              />
            </div>
            <div className="mb-3 col-md-6">
              <label className="form-label fw-semibold">CVV</label>
              <input
                type="password"
                className="form-control"
                placeholder="***"
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100 mt-3 py-2 fw-bold">
            Pay Now
          </button>
        </form>
      )}

      {paymentMethod === "upi" && (
        <form className="card p-4 shadow-sm border-0 rounded-4">
          <div className="mb-3">
            <label className="form-label fw-semibold">UPI ID</label>
            <input
              type="text"
              className="form-control"
              placeholder="example@upi"
            />
          </div>
          <button type="submit" className="btn btn-success text-white w-100 mt-3 py-2 fw-bold">
            Pay via UPI
          </button>
        </form>
      )}

      {paymentMethod === "atm" && (
        <form className="card p-4 shadow-sm border-0 rounded-4">
          <div className="mb-3">
            <label className="form-label fw-semibold">ATM Card Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="XXXX XXXX XXXX XXXX"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">PIN</label>
            <input
              type="password"
              className="form-control"
              placeholder="****"
            />
          </div>
          <button type="submit" className="btn btn-secondary w-100 mt-3 py-2 fw-bold">
            Pay via ATM
          </button>
        </form>
      )}
    </div>
  )
}

export default Payment