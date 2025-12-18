import './App.css';
import AddToCart from './AddToCart';
const Header = () => {
  return (
    <header className="header">
      <div className="logo">MyWebsite</div>

       <nav>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
        </ul>
      </nav> 
      <AddToCart/>
    </header>
  );
};

export default Header;
