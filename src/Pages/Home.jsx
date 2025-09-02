import React, { useState } from 'react'
import bgImg from '../assets/web-e.webp'
import { useAuth } from '../Auth/AuthContext'
import FloatImg from '../components/FloatImg'
import ProductCard from '../components/ProductCard'
import products from '../data/products'
import categoryImages from '../data/categoryImages'
import defaultImg from '../assets/category/categoryAll.png'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const{ isLogged } =useAuth()
  const navigate=useNavigate();
  const authdata=JSON.parse(localStorage.getItem('authdata') || '[]')
  const username = authdata.length > 0 ? authdata[0]?.name :'';

  const [searchTerm,setSearchTerm]=useState('')
  const [selectedCategory,setSelectedCategory]=useState('All')
  const categories=['All','Mobile','Shoes','Electronics','Watch','Furniture']

  const handleSearch=(e)=>{
    e.preventDefault();
  }

  const filterProducts = products.filter((product)=>{
    const matchCategory=selectedCategory === 'All' || product.category === selectedCategory;
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCategory && matchSearch
  });

  const handleProductClick=(product)=>{
    localStorage.setItem('selectProduct',JSON.stringify(product))
    navigate(`/product/${product.id}`);
  }
  
  return (
    <div>
      {/* main image section */}
      <div
        className='p-3 p-md-5 mb-4  bg-light rounded-3 shadow position-relative'
        style={{
          backgroundImage:`url(${bgImg})`,
          backgroundSize:'cover',
          backgroundPosition:'center',
          backgroundRepeat:'no-repeat'
        }}
        >
        <div className='container py-5 position-relative'>
          {isLogged ?(
          <h2 className='fw-bold text-white'>
            {`Hi,${username}..`} Welcome to <span className='orangered'>FlexTech </span>
          </h2>
          ):(
          <h2 className='fw-bold text-white'>
            Welcome to <span className='orangered'>FlexTech </span>
          </h2>
          )}
         
          <p className=' col-md-8 py-4 text-secondary small'>
             Experience the joy of hassle-free online shopping with FlexTech — where quality meets convenience.
            Browse from a wide range of gadgets, electronics, and accessories, all delivered to your doorstep
            at the best prices. Shop smart, shop safe, shop with confidence!
          </p>
          <button className='btn orangered-btn fw-semibold ' >
            Shop Now
          </button>
        </div>

      </div>

      {/* search box */}
      <form action="" onSubmit={handleSearch}>
        <div className='d-flex mb-4'>
          <input type="text"
          className='form-control bg-light'
          placeholder='Search for products,mobiles and furniture..'
          value={searchTerm} 
          onChange={(e)=> setSearchTerm(e.target.value)} />
          
        </div>
      </form>

      {/* floating image section */}
      <FloatImg/>

      {/* category filter */}
      <div className='card p-3 my-4 bg-light shadow-sm border-0'>
        <h5 className='text-center mb-3'>Product Category</h5>

        {/* large screen */}
        <div className='d-none d-lg-flex flex-wrap gap-3 justify-content-around'>
          {categories.map((category)=>(
            <button 
            key={category}
            onClick={()=>setSelectedCategory(category)}
            className={`border-0 category-btn d-flex flex-column align-items-center px-2 py-2 fw-semibold text-black 
              ${selectedCategory === category ? 'active':''
            }`}
            style={{
              width:'100px',
              borderRadius:'8px',
              transition:'transform 0.3s ease'
            }}>
              <img src={categoryImages[category] || defaultImg} 
                alt={`${category} icon`} 
              style={{
                width:'60px',
                height:'60px',
                objectFit:'cover',
                borderRadius:'6px',
                marginBottom:'6px',
                marginTop:'4px'
              }} />
              <p className='mb-1 text-center'>{category}</p>
            </button>
          ))}
        </div>

        {/* small */}
        <div className=' d-block d-lg-none'>
          <div className='d-flex flex-nowrap gap-4 justify-content-around overflow-auto px-2 hide-scrollbar'>
            {categories.map((category)=>(
              <button
              key={category}
              onClick={()=>setSelectedCategory(category)}
              className={`border-0 category-btn d-flex flex-column align-items-center px-3 my-4 fw-semibold text-black
              ${selectedCategory === category ? 'active':''}`}
              style={{
                  minWidth: '90px',
                  borderRadius: '8px',
                  flex: '0 0 auto',
                  transition: 'transform 0.3s ease',
                }}>

                <img src={categoryImages[category] || defaultImg} alt={`${category} icon`} 
                  style={{
                    width: '60px',
                    height: '60px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    marginBottom: '6px',
                    marginTop: '4px',
                  }}/>
                  <p className='mb-1 text-center'>{category}</p>
              </button>
            ))}
          </div> 
        </div>
      </div>

      {/* product list */}
      <div className='row mt-5'>
        <h4 className='mb-3'>Products</h4>
        {filterProducts.length > 0 ?(
          filterProducts.map((product)=>(
            <div
            key={product.id}
            onClick={()=>handleProductClick(product)}
            className='col-sm-6 col-md-4 col-lg-3 mb-4'
            style={{cursor:'pointer'}}
            >
              <ProductCard product={product} showActive={false}/>
            </div>
          ))
        ):(
          <p className='text-muted'>No product found matching your search or category. </p>
        )}
      </div>
    </div>
  )
}

export default Home