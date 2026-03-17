import { Link } from 'react-router-dom';
import stylesProduct from './Product.module.css';
import { useState } from 'react';

function Product(props){
    const[inputData,setInputData]=useState(
            {
                name:'',
                type:'',
                price:''
            }
        )
    
        function PostData(e){
            const Data={
                name:props.name,
                type:props.type,
                price:props.price,
                img:props.img
            }
            setInputData({Data})
            fetch('http://localhost:3000/Cart',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(Data)
            })
        }




    return(
        <>
        <div className={stylesProduct.ProductCart}>
            <div className='image'><img src={props.img}/></div>
            <div className={stylesProduct.ProductDetails}>
                <p className={stylesProduct.header}>{props.name}</p>
                <p className={stylesProduct.name}>{props.type}</p>
                <p className={stylesProduct.price}>₹{props.price}</p>
                <Link to="/Cart" onClick={(e)=>PostData(props)}><button>Add To Cart</button></Link>
            </div>
        </div>
        </>
    );
}



export default Product;