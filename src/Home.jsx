import NavBar from './NavBar';
import ImgSlider from './ImageSlider/ImgSlider.jsx';
import ProductMap from './Product/ProductMap';
import WomensWear from './Product/WomensWear/WomensWear.jsx';
import MensWear from './Product/MensWear/MensWear.jsx';
import img from './assets/mainImage4.png';
import Contact from './Contact/Contact.jsx';
import { Link } from 'react-router-dom';



function Home(){
    return(
        <>
       <div className='offer'>Get EXTRA 10% Offer on Orders Above ₹2500 Code:IND23</div>
        <NavBar/>
        <img src={img} style={{margin:"3% auto", maxWidth:"100%"}} />
        <ProductMap/>
        <WomensWear/>
        <MensWear/>
        <Contact />
        </>
    )
}


export default Home;