import React from 'react'

const Card = (props) => {
  return (
      <div className='card'>
        <div className='top'>
            <button className='backbtn'>🡨</button>
            <button className='optionbtn'>⋮</button>
        </div>
        
        <img src={props.img} alt="" />
        
        <div className='center'>
            <div className='head'>
              <h2 className='name'>{props.name} </h2>
              <h2 className='price'>{props.price}</h2>
            </div>
          <h3 className='category'>{props.category}</h3>
          <button className='detailbtn'>Details</button>
          <button className='reviewbtn'>Reviews</button>
          <div className='descp'>
            <p className='description'>{props.descp}</p>
            <span className='seemore'>See more</span>
          </div>
        </div>
        <div className='bottom'>
          <div className='inc'>
            <button className='minus'>−</button>
            <h2>1</h2>
            <button className='plus'>＋</button>
          </div>
          <button className='addtocart'>Add to Cart</button>
        </div>
      </div>
  )
}

export default Card
