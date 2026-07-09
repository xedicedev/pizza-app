import { useContext, useEffect, useState } from 'react'
import {Button, Card, Col, Form, InputGroup, Row} from 'react-bootstrap'
import data from '../provider/data'
import { BasketContext } from '../provider/context'

function Pizza({item}) {
  const {dispatchBasket, setShow} = useContext(BasketContext)
  const sizes = data.sizes
  const {id, name, price, img, desc} = item
  const path = './assets/img/'
  const [olcu, setOlcu] = useState('')
  const [eded, setEded] = useState(0)

  useEffect( () => setOlcu(Object.keys(price)[0]), [item] )
 
  return (
    <Col>
      <Card>
        <Card.Img variant="top" src={path + img} />
        <Card.Body>
          <Card.Title>{name}</Card.Title>
          <Card.Text>{desc}</Card.Text>
          <Row>
            <Col>
              <select onChange={e => setOlcu(e.target.value)} className="form-select">
                {Object.keys(price).map((s, i) => <option key={i} value={s}>{sizes[s]}</option>)  }
              </select>
            </Col>
            <Col>
               <div size="sm" className='d-flex flex-nowrap'>
                <Button onClick={() => setEded(eded > 0 ? eded - 1 : 0)} variant="outline-secondary" size="sm">-</Button>
                <span className='eded'>{eded}</span>
                <Button onClick={() => setEded(eded + 1)} variant="outline-secondary" size="sm">+</Button>
              </div>
            </Col>
          </Row>
          <Row>
            <Col>
              <h3>{(eded || 1) * price[olcu]}₼</h3>
            </Col>
            <Col>
              <Button onClick={() => { if (eded) {
                    dispatchBasket({type: 'add', payload: {id, olcu, eded}})
                    setShow(true)
                  }}} variant="warning" className='text-nowrap px-2 py-1 mt-2 '>Səbətə At</Button>
            </Col>
          </Row>
          
        </Card.Body>
      </Card>
    </Col>  
  )
}

export default Pizza