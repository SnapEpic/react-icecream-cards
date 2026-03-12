import React from 'react'
import Card from './components/Card'

const App = () => {
  const iceCreams = [
  {
    img:"/images/ice.png",
    icecreamname: "Tropical Sunset Sorbet",
    price: "$35.00",
    category: "Ice Cream",
    description: "Topical Sunset Sorbet is a refreshing frozen dessert that typically features vibrant flavours inspired by tropical fruits such as mango, pineapple, passion fruit, and coconut.Adds exciting flavours to the every bite you take."
  },
  {
    img:"/images/choco.png",
    icecreamname: "Midnight Chocolate Dream",
    price: "$30.00",
    category: "Ice Cream",
    description: "A rich and creamy chocolate ice cream made with premium dark cocoa. It delivers a deep chocolate flavor with a silky smooth texture. Each scoop feels indulgent and satisfying for chocolate lovers. Perfect as a dessert after dinner or a sweet late-night treat."
  },
  {
    img:"/images/blueb.png",
    icecreamname: "Berry Bliss Delight",
    price: "$40.00",
    category: "Ice Cream",
    description: "A delightful blend of strawberries, blueberries, and raspberries swirled into creamy vanilla ice cream. The fruity sweetness balances beautifully with the smooth dairy base. Every bite feels fresh and vibrant. Ideal for those who enjoy a mix of creamy and fruity flavors."
  }
];
  return (
    <div className='parent'>
      {iceCreams.map(function(elem,idx){
        return <div key={idx}>
          <Card name={elem.icecreamname} img={elem.img} price={elem.price} category={elem.category} descp={elem.description} />
        </div>
      })}
    </div>
  )
}

export default App
