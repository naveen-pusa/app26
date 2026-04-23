import Nav from 'react-bootstrap/Nav';
import Footer from '../footer/Footer';
import { Carousel } from 'bootstrap/dist/js/bootstrap.bundle.min';
import BCarousel from '../carousel/BCarousel';
import { Link } from 'react-router-dom';
// import Carousel from '../Carousel/Carousel';

function Header() {

  const naviagtion = [
    {name:"Home", path:"/"},
    {name:"Products",path:"/products"},
    {name:"Cards", path:"/cards"},
    {name:"Footer",path:"/footer"},
    {name:'UserList', path:"/userList"}
  ]

  return (    
    <>
     <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        {naviagtion.map(item =>(
        <Link className='nav-link' to={item.path}>
               {item.name}
        </Link>
      ))}
      </ul>
      <form class="d-flex">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>

     


     
    </>
  );
}

export default Header
