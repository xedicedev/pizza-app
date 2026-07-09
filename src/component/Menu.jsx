import { useOutletContext } from "react-router"
import Pizza from "./Pizza"
import { Container, Form, Row } from "react-bootstrap"
import { useContext, useState } from "react"
import { FilterContext } from "../provider/context"

function Menu() {
    const {setText, setFilter} = useContext(FilterContext)
    const {pizza} = useOutletContext()
    const farr = ['all', 'chick', 'meat', 'vegan', 'spicy']

    return (
        <div className="menu">
            <h2>Menyu</h2>
            <div id="filter" className="py-2">
                <Form.Control onInput={e => setText(e.target.value)} size="lg" type="search" placeholder="Axtar.." />
                <fieldset className="py-3">
                    {farr.map((f, i) => <Form.Check onClick={
                        e => { setFilter(f)}
                    } label={f} name="f" inline type='radio' id={f} key={i}  
                    defaultChecked={i === 0}/>)}
                </fieldset>
            </div>
            <Container>
                <Row xs={1} md={2} lg={4} className="g-4">
                    {pizza.map((item, i) => <Pizza item={item} key={i}  />)}
                </Row>
            </Container>
        </div>
    )
}

export default Menu