import React, { useEffect, useState } from 'react'
import './Products.css'
import {productsData} from './productsData'
import { useDispatch, useSelector } from 'react-redux'
import { cartIncreament } from './action'


export const Products = () => {
  const [data, setData] = useState()
  const dispatch = useDispatch()
  const searchedData = useSelector(state=>state.search)

  
  const getProducts = async() =>{
    const res = await fetch('http://localhost:4000/products')
    const data = await res.json()
    setData(data)
  }
 
  const fetchData = () => {
    if(searchedData.length === 0 ){
      setData(productsData)
    } else if(searchedData.length !==0){
      setData(searchedData)
    }
  }
  useEffect(() => {
    fetchData()
  }, [searchedData])

  const handleAddToCart = (id) => {
    console.log(id, 'id');
        const filteredData = data.filter((item) => item._id === id)
        console.log(filteredData);
        dispatch(cartIncreament(filteredData))
  }
  

  useEffect(() => {
    getProducts()

  }, [])
  
  return (
    <div className='productsContainer'>
      {
        data?.map((item) => {
          const {_id,image, name,priceCents,rating,keywords} = item;
          
          return(
                    <div className="card" key={_id}>
            <img src={image} alt="products"  className='cardImg'/>
            <p className='desc'>{name}</p>
            <div className="ratingContainer">
            <img src={rating.stars} alt="rating" className='rating'/>
            <span className='rating-count'>{rating.count}</span>
            </div>
            <h5 className='price'>${priceCents}</h5>
            <select id='keywords'>
              <option >{keywords.length}</option>
            </select>
            <button className='addBtn' onClick={() => handleAddToCart(_id)}>Add to Cart</button>
        </div>
          )
        })
      }
    </div>
  )
}

