import { useEffect, useReducer, useState } from "react"
import { Outlet } from "react-router"
import { Container } from "react-bootstrap"
import Footer from "./Footer"
import Header from "./Header"
import Cart from "./Cart"
import data from "../provider/data"
import basketReducer from "../provider/basketReducer"
import pizzaFilter from "../provider/filter"
import { BasketContext, FilterContext } from "../provider/context"

function App() {
  const [basket, dispatchBasket] = useReducer(basketReducer, localStorage.basket ? JSON.parse(localStorage.basket) : [])
  const [show, setShow] = useState(false)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  return (
    <BasketContext value={{basket, dispatchBasket, show, setShow}}>
      <FilterContext value={{setText, setFilter}}>
        <Header />
        <main className="py-5 mt-5">
            <Container>
                <Outlet context={{pizza: pizzaFilter(text, filter)}} />
            </Container>
        </main>
        <Footer />
        <Cart />
      </FilterContext>
    </BasketContext>
  )
}
export default App