import Header from './Header'
import CardPizza from './CardPizza'
import { pizzas } from './pizzas'

const Home = () => {
  return (
    <>
      <Header />

      <main className="cards-container">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            name={pizza.name}
            price={pizza.price}
            ingredients={pizza.ingredients}
            img={pizza.img}
          />
        ))}
      </main>
    </>
  )
}

export default Home