import { Link } from "react-router-dom"
import eyeIcon from '../../../assets/eye.svg'

import "../Authentication.css"
import { useEffect, useRef, useState } from "react"
import api from "../../../api"

function Registration(){
    const[email, setEmail] = useState("")
    const[password, setPass] = useState("")
    const[passCopy, setPassCopy] = useState("")

    const[user, setUser] = useState(null)
    const[userCreated, setUserCreated] = useState(false)

    const[isShowPassword, setIsShowPassword] = useState(false)
    const[isWrongInput, setIsWrongInput] = useState(false)
    const[error409, setError409] = useState(false)

    const handleRegistration = () =>{

        if(!(password === passCopy)){
            setIsWrongInput(true)
            return
        }
           

        api.post('/auth/register', {email, password})
            .then(resp => {
                setUser(resp.data)
                setUserCreated(true)
            })
            .catch(err => {
                setUserCreated(false)
                if(err.status == 409){
                    setError409(true)
                    console.error("Такой пользователь уже существует!")
                }
            })
    }

    if(userCreated){
        console.log("Здравствуйте, " + user.email)
    }

    return( 
        <div className="registration">
            <p className="auth__title">книголист</p>
            <p className="auth__auth-title">Создать аккаунт</p>
            <div className="auth__input-block">
                <p className="auth__input-block-title">Электронная почта</p>
                <input 
                    className="auth__input-block-input" 
                    placeholder="example@mail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}/>   
            </div>

            <div className="auth__input-block">
                <p className="auth__input-block-title">Пароль</p>
                <input 
                    className={isWrongInput ? "auth__input-block-input-wrong" : "auth__input-block-input"}
                    type={isShowPassword ? 'text': 'password'}
                    value={password}
                    onChange={(e) => {
                        setPass(e.target.value)
                        setIsWrongInput(false)
                    }}/>
                {isWrongInput ? <p className="failed-login">Пароли должны совпадать!</p>: <></>}      
                <img 
                    className="auth__input-block-svg"
                    src={eyeIcon} 
                    alt="Иконка глаза"
                    onClick={() => setIsShowPassword(!isShowPassword)}
                />   
            </div>

            <div className="auth__input-block">
                <p className="auth__input-block-title">Повторить пароль</p>
                <input 
                    className={isWrongInput ? "auth__input-block-input-wrong" : "auth__input-block-input"}
                    type={isShowPassword ? 'text': 'password'}
                    value={passCopy}
                    onChange={(e) => {
                        setPassCopy(e.target.value)
                        setIsWrongInput(false)
                    }}/>
                <img 
                    className="auth__input-block-svg"
                    src={eyeIcon} 
                    alt="Иконка глаза"
                    onClick={() => setIsShowPassword(!isShowPassword)}
                />   
            </div>

            {userCreated ? 
                <p className="success-login">Вы успешно зарегистрировались!</p> 
                    : <></>}
            {error409 ? 
                <p className="failed-login">Такой EMAIL уже существует! Попробуйте другой.</p> 
                    : <></>}

            <button className="auth__btn" onClick={handleRegistration}>Зарегистрироваться</button>
            <p className="auth__not-auth">Уже есть аккаунт?
                <Link className="auth__auth" to={'/auth/login'}> Войти</Link>
            </p>
        </div>
    )
}

export default Registration