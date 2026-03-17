import styles from './cart.module.css'
import minus from '../assets/minus.png'
import plus from '../assets/plus.png'
import { useState } from 'react'


function CartItem(props){
    const [data,setData]=useState(0)

    function reduce(){
        setData(preval=>preval-1)
    }

    function increase(){
        setData(preval=>preval+1)
    }

    return(
        <>
        <div className={styles.Cart}>
            <div className={styles.item}>
                <div><img src={props.img} width="200px"/></div>
                <div style={{margin:'2% auto'}}>
                    <div style={{fontSize:'25px', padding:'10px'}}>{props.name}</div>
                    <div style={{fontSize:'15px', padding:'10px'}} >{props.type}</div>
                    <div className={styles.price} >{props.price}</div>
                    <div style={{border:"1px solid", margin:'10px'}}>
                        <div><img src={minus} width="20px" onClick={reduce}/> {data} <img src={plus} width="20px" onClick={increase}/></div>
                    </div>
                    <div>
                        <button >Remove</button> 
                    </div>
                </div>
            </div>
            


            
        </div>
        </>
    )
}


export default CartItem;