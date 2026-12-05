import { useNavigate } from "react-router-dom";
import "./Footer.css";

function Footer(){
    const navigate = useNavigate()

    return (
        <div className="footer">
            <div className="footer__top_side">
                <div className="footer__expand_logo">
                    <span>Книголист</span>
                    <span>Ваше место среди книг.</span>
                </div>
                <button 
                    className="footer__btn"
                    onClick={() => navigate('/about-us')}>О магазине</button>
                <button 
                    className="footer__btn" 
                    onClick={() => navigate('/deliver-and-order')}>Доставка и оплата</button>
                <button 
                    className="footer__btn"
                    onClick={() => navigate('/contact-us')}>Контакты</button>
            </div>
            <hr></hr>
            <div className="footer_bottom_side">
                <p>© 2026 Книголист</p>
                <p>Политика конфиденциальности</p>
            </div>
        </div>
    )
}

export default Footer