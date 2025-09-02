import React from 'react'

const ProductCard = ({product ,showActive=false}) => {
  if(!product) return null;
  return (
    <div className='card h-100 shadow-sm text-center p-2'>
        {/* image */}
        <img src={`/${product.image}` || '/assets/category/categoryAll.png'} alt={product.name || 'Product Image'} 
        className='card-img-top'
        style={{
          objectFit:'contain',
          height:'200px',
          backgroundColor:'white'
        }}
        />
        {/* Product Details */}
        <div className='card-body d-flex flex-column'>
          <h5 className='card-title'>{product.name}</h5>
          <p className='card-text fw-semibold text-success'>
            {product.price !== undefined
             ? `₹${product.price.toFixed(2)}`
              :'₹ 0000'}
          </p>

          {/* Description list */}
          {!showActive && (
            <p className='card-text' style={{fontSize:'0.9rem'}}>
              {product.description?.slice(0,60) || 'No description'}
              {product.description && product.description.length > 60 ? '...':''}
            </p>
          )}

          {/* Action Buttons */}
          {showActive && (
            <div>
              <button className='btn btn-primary me-2'>
                <i className='bi bi-cart-plus'></i>
              </button>
            </div>
          )}
        </div>
        <p>
            
        </p>
    </div>
  )
}

export default ProductCard