import './Product.css';
import Price from "./Price";

function Product({name, description, index}){
    let oldprice = ["200", "1234", "32454", "30000"];
    let newprice = ["100", "1034", "22454", "20000"];
    return(
        <div className='Product'>
            <h1>{name}</h1>
            <p>{description}</p>
            <Price oldprice={oldprice[index]} newprice={newprice[index]}/>
        </div>
    )
}

export default Product;