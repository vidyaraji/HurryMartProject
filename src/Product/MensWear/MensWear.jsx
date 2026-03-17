import Mens from './Mens.jsx';
import loading from '../../assets/loading.gif';
// import heels from '../../assets/Mens/img1.jpeg';
// import sandals from '../../assets/Mens/img2.jpeg';
// import SolidShoe from '../../assets/Mens/img3.jpeg';
// import fancyCheppal from '../../assets/Mens/img4.jpg';
// import flipflop from '../../assets/Mens/img5.jpeg';
// import walkingShoe from '../../assets/Mens/img6.jpeg';
import { useEffect,useState } from 'react';

function MensWear(){
    const [Items,setItems]=useState(null);
    const[errormsg,setErrormsg]=useState(null);


    useEffect(()=>{
        fetch("http://localhost:3000/Mens")
        .then(response=>
            {return response.json()}
        ).then(Data=>setItems(Data))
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
    let itemsList=Items.map((Items)=><Mens key={Items.key} name={Items.name} type={Items.type} price={Items.price} img={Items.img}/>)
    
    return(
        <>
            <div className='WomensWear'>
                <h3>Mens Wear </h3>
                {itemsList}
            </div>
        </>
    );
}

export default MensWear;