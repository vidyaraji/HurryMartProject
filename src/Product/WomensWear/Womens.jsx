import { Link } from 'react-router-dom';
import womensstyles from './WomensWear.module.css';
import { useState } from 'react';

function Womens(props) {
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




    return (
        <>
            <div className={womensstyles.ProductCart}>
                <div className='image'><img src={props.img}/></div>
                <div className={womensstyles.ProductDetails}>
                    <p className={womensstyles.header}>{props.name}</p>
                    <p className={womensstyles.name}>{props.type}</p>
                    <p className={womensstyles.price}>₹{props.price}</p>
                    <Link to="/Cart" onClick={(e)=>PostData(props)}><button>Add To Cart</button></Link>
                </div>
            </div>
    </>
    );   
}

export default Womens;