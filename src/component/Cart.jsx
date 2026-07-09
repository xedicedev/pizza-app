import { useContext } from "react"
import { Button, Modal, Table } from "react-bootstrap"
import { FaTrashAlt } from "react-icons/fa"
import data from "../provider/data"
import { BasketContext } from "../provider/context"
import { useEffect } from "react"

function Cart() {
    const {dispatchBasket, basket, show, setShow} = useContext(BasketContext)
    const path = './assets/img/'

    useEffect(() => {
        if (basket.length === 0 && show) {
            setShow(false);
        }
    }, [basket, show, setShow]);
    return (
        <Modal show={show} onHide={()=> setShow(false)} size="lg" centered>
        <Modal.Header closeButton>
            <Modal.Title>Səbət</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <h4>Sifatişiniz</h4>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>şəkil</th>
                        <th>Adı</th>
                        <th>Ölçü</th>
                        <th>Qiymət</th>
                        <th>Sayı</th>
                        <th>Məbləğ</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {basket.map((o, i) => {
                        const p = data.pizza.find(p => p.id == o.id)
                        return (<tr key={i} className="text-center">
                            <td>{i + 1}</td>
                            <td><img className="thumb" src={path + p.img} alt="" /></td>
                            <td className="text-start">{p.name}</td>
                            <td>{o.size}</td>
                            <td>{p.price[o.size]}</td>
                            <td>
                                <Button onClick={() => dispatchBasket({type: 'edit', payload: {i, quant: o.quant - 1}})} variant="outline-warning" size='sm'>-</Button>
                                <span className="px-2">{o.quant}</span>
                                <Button onClick={() => dispatchBasket({type: 'edit', payload: {i, quant: o.quant + 1}})} variant="outline-warning" size='sm'>+</Button>
                            </td>
                            <td>{o.quant * p.price[o.size]}</td>
                            <td>
                                <FaTrashAlt onClick={() => dispatchBasket({type:'del', payload: {i}})} className="text-warning" />
                            </td>
                        </tr>)
                    } )}
                </tbody>
            </Table>
        </Modal.Body>
        <Modal.Footer>
            <Button variant='warning' onClick={() => setShow(false)}>Close</Button>
        </Modal.Footer>
        </Modal>
    )
}

export default Cart