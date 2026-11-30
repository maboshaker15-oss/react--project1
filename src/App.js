import Cart from "./cart"
import PrductPage from "./products/prodactPage";
import 'bootstrap/dist/css/bootstrap.min.css';
function App(){
  const person=[];
    return(
      <div>
        <PrductPage/>
     <Cart allData={person}/>
      </div>
      
    )
}
export default App;