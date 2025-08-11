import Product from "./Product"; 
import './ProductList.css';

function ProductList({name, description}){
    return(
        <div className='ProductList'>
            <Product name='Phone' description='Crazy' index ={0}/> 
            <Product name='Bedsheet' description='Crazy' index ={1}/> 
            <Product name='Pen' description='Crazy' index ={2}/> 
            <Product name='Sofa' description='Crazy' index ={3}/> 
        </div>
    )
}

export default ProductList;