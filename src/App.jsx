import { useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Cart from './Cart'
import { pizzaCart } from './pizzas'
import './App.css'

function App() {
  const [cart, setCart] = useState([...pizzaCart])

  const total = cart.reduce(
    (acc, pizza) => acc + pizza.price * pizza.count,
    0
  )

  return (
    <>
      <Navbar total={total} />
      <Cart cart={cart} setCart={setCart} />
      <Footer />
    </>
  )
}

export default App