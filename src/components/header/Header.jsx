import Nav from 'react-bootstrap/Nav';
import Footer from '../footer/Footer';
import { Carousel } from 'bootstrap/dist/js/bootstrap.bundle.min';
import BCarousel from '../carousel/BCarousel';
// import Carousel from '../Carousel/Carousel';

function Header() {
  return (
    <>
    <h1>Header</h1>
      <div className='bg-primary p-3 d-flex justify-content-evenly'>
        <Nav
          activeKey="/home"
          onSelect={(selectedKey) => alert(`selected ${selectedKey}`)}
        >
          <Nav.Item>
            <Nav.Link href="/home" className='text-white fs-5 mx-5'>Active</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="link-1" className='text-white fs-5 mx-5'>Courses</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="link-2" className='text-white fs-5 mx-5'>About</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="link-2" className='text-white fs-5 mx-5'>Contect</Nav.Link>

          </Nav.Item>
        </Nav>

       
      </div>
      <BCarousel/>
     
    </>
  );
}

export default Header
