import { useEffect, useState } from "react";
import CartItem from "./CartItem";
import styles from './cart.module.css'
import NavBar from "../NavBar";


function Cart(){
    const [data,setData]=useState(null)
    useEffect(()=>{
        fetch('http://localhost:3000/Cart')
        .then(response=>{
            return response.json();
        })
        .then(data=>setData(data))
    },[])
    if(!data){
        return<>
        No Items </>
    }   

    let itemsList=data.map((data)=><CartItem key={data.id} name={data.name} type={data.type} price={data.price} img={data.img}/>)
    return <>
    <NavBar/>
    <div style={{display:"flex"}}>
    <div style={{flexBasis:'80%'}}>
        {itemsList}
    </div>
    <div className={styles.total} style={{flexBasis:'20%'}}>
        <div>Total Items</div>
    </div>
    </div>
    </>
}


export default Cart;