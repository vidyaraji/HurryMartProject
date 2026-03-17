import styles from './NavBar.module.css';
import logo1 from './assets/logo.png';
import home from './assets/home.png';
import myorders from './assets/checkout.png';
import login from './assets/enter.png';
import cart from './assets/shopping-cart.png';
import seller from './assets/seller.png';
import contact from './assets/phone-call.png';

function NavBar(){
    return(
        <>
        <div className={styles.NavBar}>
        <ul>
            <div className={styles.icon}><li><img src={logo1} width="120px"/></li></div>
            <div className={styles.Navlinks}>
                <div className={styles.Navlinks1}><li><div><img src={home} width="20px"/> Home</div></li>
                <li><div><img src={myorders} width="20px"/> My Orders</div></li>
                <li><div><img src={login} width="20px"/>  Login</div></li>
                <li><div><img src={cart} width="20px"/> Cart</div></li>
                <li><div><img src={seller} width="20px"/> Become a Seller</div></li>
                <li><div><img src={contact} width="20px"/> Contact</div></li></div>
                <hr/>
            <div className={styles.Navlinks2}>
                <li>New Arrival</li>
                <li>Men</li>
                <li>Women</li>
                <li>Kids</li>
                <li>Trending</li></div></div>
        </ul>
        </div>

        </>
    );
}

export default NavBar;