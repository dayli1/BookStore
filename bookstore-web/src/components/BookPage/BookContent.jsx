import { useState } from 'react'
import api from "../../api"

import "./BookContent.css"
import "./ModalWindowPurchase.css"
import Button from '../UI/Button/Button'
import { useNavigate } from 'react-router-dom'

function BookContent({book}){
    const navigate = useNavigate()
    const[isLoadingCover, setIsLoadingCover] = useState(false)
    const[isPurchasePhase, setIsPurchasePhase] = useState(false)
    const[notLogin, setNotLogin] = useState(false)
    const[isSuccessPurchasePhase, setIsSuccessPurchasePhase] = useState(false)

    const handlePurchase = () => {
        let userId = null
        api.get("/auth/me")
            .then(response => {
                if(response.data == null || response.status == 204){
                    setNotLogin(true)
                    return;
                }

                userId = response.data.id

                const order = {
                    id: null,
                    bookId: book.id,
                    userId: userId,
                    statusId: 1
                }

                console.log(order)

                api.post("/order/create", order)
                    .then(response => {
                        if(response.status == 200){
                            setIsPurchasePhase(false)
                            setIsSuccessPurchasePhase(true)
                        }
                        else{
                            setIsSuccessPurchasePhase(false)
                        }
                    })
                    .catch(error => console.error(error))
            })
            .catch(error => console.error(error))  
    }

    return(
        <div className="book">
            {isLoadingCover ? <CoverTemp title={book.title}/> : 
                <img 
                    className="book__cover" 
                    alt="Обложка книги" 
                    loading="lazy"
                    src={`http://localhost:8080/api/books/${book.id}/cover`} 
                    onError={()=>setIsLoadingCover(true)}
                />}
            
            <div className="book__content">
                <div className="book__content-available">В наличии</div>
                <p className="book__content-title">{book.title}</p>
                <p className="book__content-author">{book.author.surname} {book.author.name}</p>
                <p className="book__content-genre">Жанр ● {book.genre.name}</p>
                <p className="book__content-desc">{book.desc}</p>
                <p className="book__content-price">{book.price} ₽</p>
    
                <div className="book__content-btn-buy-wrapper">
                    <Button
                        onClick={() => setIsPurchasePhase(true)}
                        children={"Запросить покупку"}/>
                </div>
                
                {isPurchasePhase && (<PurchaseWindow 
                    title={book.title}
                    price={book.price}
                    onPurchase={handlePurchase}
                    notLogin={notLogin}
                    setIsPurchasePhase={setIsPurchasePhase}/>)}
                
                {isSuccessPurchasePhase && (<SuccessPurchase 
                    handleClick={() => navigate('/catalog')}/>)}

                <p className="book__content-note">Без списания средств. <br />Магазин свяжется с вами для отправки книги.</p>
                <hr></hr>
                <div className="book__content-footer">
                    <p className="book__content-footer-material">Бумажная книга</p>
                    <p className="book__content-footer-isbn">ISBN {book.isbn}</p>
                </div>
            </div>
        </div>
    )
}

function CoverTemp({title}){
    return(
        <div className='book-content-cover-temp'>
            <p className='book-content-cover-temp-title'>{title}</p>
            <p className='book-content-cover-temp-footer'>книголист<br/>наш каталог</p>
        </div>
    )
}

function SuccessPurchase({handleClick}){
    return(
        <>
            <div className="bg-gray"></div>
            <div className='success-purchase'>
                <p className='success-purchase__title'>Заказ оформлен</p>
                <p className='success-purchase__hint'>Ожидайте изменения в статусе заказа во вкладке "Мои книги". Администратор одобрит заявку.</p>
                <hr></hr>
                <Button 
                    onClick={handleClick}
                    children={"Вернуться в каталог"}/>
            </div>
        </>
    )
}

function PurchaseWindow({title, price, setIsPurchasePhase, onPurchase, notLogin}){
    return(
        <>
            <div className="bg-gray"></div>
            <div className="purchase-window">
                <p className="purchase-window__confirm-title">подтверждение</p>
                <p className="purchase-window__request-title">Запросить покупку?</p>
                <p className="purchase-window__content">«{title}» ● {price}₽</p>
                <p className="purchase-window__content">Магазин свяжется с вами для оплаты.<br/>Сейчас деньги не списываются.</p>
                
                {notLogin ? 
                    <p className='purchase-window__label-not-login'>Покупка доступна только авторизованным пользователям.</p> : <></> }

                <hr></hr>
                <div className="purchase-window__buttons">
                    <Button
                        variant={"white"}
                        onClick={() => setIsPurchasePhase(false)}
                        children={"Отмена"}/>
                    <Button
                        onClick={onPurchase}
                        children={"Отправить запрос"}/>
                </div>
            </div>
        </>
        
    )
}

export default BookContent