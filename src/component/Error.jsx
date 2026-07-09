import { Button, ButtonGroup } from "react-bootstrap"
import {  Link, useNavigate } from "react-router"

function Error() {
  let navigation = useNavigate()
  return (
    <div>
        <h2>Error 404</h2>
        <p>Page not found...</p>
        <p>Turn back to the  <Link to="/main">Home page</Link></p>
        <ButtonGroup>
          <Button variant="outline-secondary" onClick={() => navigation('/main')}>Ana</Button>
          <Button variant="outline-secondary" onClick={() => navigation('/menu')}>Menyu</Button>
          <Button variant="outline-secondary" onClick={() => navigation('/contact')}>Əlaqə</Button>
        </ButtonGroup>
    </div>
  )
}

export default Error