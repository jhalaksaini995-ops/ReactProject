import { useDispatch } from 'react-redux';
import Header from './header';
import Product from './Product';
import { clearItems } from './redux/slice';

function App() {
  const dispatch=useDispatch();

  return (
    <>
  <Header/>
    <Product/>
    </>
  )
}

export default App;

