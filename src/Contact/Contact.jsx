import logo from '../assets/logo.png';
import appleLogo from '../assets/Contact/apple.png';
import playstore from '../assets/Contact/playstore.svg';
import insta from '../assets/Contact/insta.png';
import x from '../assets/Contact/x.png';
import facebook from '../assets/Contact/facebook.png';
import call from '../assets/Contact/call.png';
import mail from '../assets/Contact/mail.svg';
import styles from './Contact.module.css';




function Contact(){
    return(
        <>
        <div className={styles.contact}>
            <img src={logo} className={styles.logo}/>
            <div className={styles.ContactUs}>
                <div className={styles.division}>
                    <p>Experience Hurry Mart on</p>
                    <div className={styles.socialMedia}>
                    <div>
                        <img src={appleLogo} width="30px"/>
                        <p>Download on the <br/><span>App Store</span></p>
                    </div>
                    <div>
                        <img src={playstore} width="30px"/>
                        <p>Download on the <br/><span>play Store</span></p>
                    </div>
                    </div>
                </div>
                <div className={styles.division}>
                <p>Stay in Touch</p>
                <div className={styles.apps}>
                    <img src={insta} width="50px"/>
                    <img src={x} width="50px"/>
                    <img src={facebook} width="50px"/>
                </div>
            </div>
            <div className={styles.division}>
                <p>Customer Support Contact</p>
                <div>
                    <div><p><img src={call} width="30px"/> Call Us To</p><p>1744-54-2005</p></div>
                </div>
                <div>
                    <div><p><img src={mail} width="30px"/> Mail Us To </p><p>hurrymart2023@gmail.com</p></div>
                </div>
            </div>
            </div>
        </div>
        </>
    );
}


export default Contact;