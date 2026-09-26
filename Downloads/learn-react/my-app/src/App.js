import AboutPage from "./AboutPage";
import ProductPage from "./ProductPage";

function MyButton(){
  function handleClick () {
    alert('You have clicked the Button');
  }
  return (
    <button onClick={handleClick}>
      I'm a Button
    </button>
  );
}
 

export default function App(){
  return(
    <div>
    <h1>Hello welcome to the page</h1>
    <MyButton/>
    <AboutPage/>
    <ProductPage/>
    </div>
  );
}