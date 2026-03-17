import { useEffect,useState } from 'react';
import ProductItem from './Product.jsx';
import loading from '../assets/loading.gif';





function ProductMap(){
    const [Items,setItems]=useState(null);
    const [errormsg,setErrormsg]=useState(null);

    useEffect(()=>{
        fetch('http://localhost:3000/Data')
        .then(response=>{
            return response.json();
        }
        ).then(data=>setItems(data))
        .catch((error)=>setErrormsg(error.message))
    },[])

    if(!Items){
        return <>
         <div className='error'>
            <div><img src={loading} width="50px"/></div>
         <div>{errormsg}<br/>Please Ensure Your Json Server Connection</div></div>
        </>
    }

    let itemsList=Items.map((Items)=><ProductItem key={Items.key} name={Items.name} type={Items.type} price={Items.price} img={Items.img}/>)
    return(
        <>
        <div className='ProductList'>
            {itemsList}
        </div>
        </>
    );
}

export default ProductMap;