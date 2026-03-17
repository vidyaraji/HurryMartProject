import { useEffect, useState } from 'react';
import Womens from './Womens.jsx';
import loading from '../../assets/loading.gif';
// import heels from '../../assets/Womens/heels.jpg';
// import sandals from '../../assets/Womens/sandals.jpg';
// import SolidShoe from '../../assets/Womens/SolidShoes.jpg';
// import fancyCheppal from '../../assets/Womens/fancyCheppal.jpeg';
// import flipflop from '../../assets/Womens/flipflop.jpeg';
// import walkingShoe from '../../assets/Womens/walkingShoe.jpeg';

function WomensWear(){
    const [Items,setItems]=useState(null);
    const [errormsg,setErrormsg]=useState(null);

    useEffect(()=>{
        fetch("http://localhost:3000/Womens")
        .then(response=>{
            return response.json();
        }).then(data=>setItems(data))
        .catch(error=>setErrormsg(error.message));
    },[])

    if(!Items){
        return( 
        <>
        <div className='error'>
        <div><img src={loading} width="50px"/></div>
        <div>{errormsg}<br/>Please Ensure Your Json Server Connection</div></div>
        </>);
    }
    let itemsList=Items.map((Items)=><Womens key={Items.key} name={Items.name} type={Items.type} price={Items.price} img={Items.img}/>)
    return(
        <>
            <div className='WomensWear'>
                <h3>Womens Wear Shoes</h3>
                {itemsList}
            </div>
        </>
    );
}

export default WomensWear;