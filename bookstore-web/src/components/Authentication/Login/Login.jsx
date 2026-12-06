import { Link, useNavigate } from "react-router-dom"
import eyeIcon from '../../../assets/eye.svg'

import "../Authentication.css"
import { useEffect, useState } from "react"
import { useAuth } from "../../Contexts/AuthProvider"

function Login(){
    const[email, setEmail] = useState("")
    const[password, setPass] = useState("")
    const[isShowPassword, setIsShowPassword] = useState(false)
    const[isWrongAuth, setIsWrongAuth] = useState(false)
    const { login } = useAuth()

    useEffect(()=>{
        if(isWrongAuth)
            setIsWrongAuth(false)
    }, [email, password])

    const handleLogin = () =>{
        setIsWrongAuth(false)

        login(email, password)
            .catch(error => {
                if (error.response?.status === 401) {
                    setIsWrongAuth(true);
                } else {
                    console.error(error);
                }
            })
    }

    return(
        <div className="auth">
            <p className="auth__title">книголист</p>
            <p className="auth__auth-title">Вход в аккаунт</p>
            <p className="auth__welcome">Рады видеть вас снова</p>
            <div className="auth__input-block">
                <p className="auth__input-block-title">Электронная почта</p>
                <input 
                    className={isWrongAuth ? 
                        "auth__input-block-input-wrong" : 
                        "auth__input-block-input" 
                    }
                    placeholder="Введите электронную почту"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}/>
                {isWrongAuth ? 
                    <p className="auth__input-block-hint">Проверьте почту</p> :
                    <></>
                }    
            </div>
            <div className="auth__input-block">
                <p className="auth__input-block-title">Пароль</p>
                <input 
                    className={isWrongAuth ? 
                        "auth__input-block-input-wrong" : 
                        "auth__input-block-input" 
                    }
                    type={isShowPassword ? 'text': 'password'}
                    value={password}
                    onChange={(e) => setPass(e.target.value)}/>
                {isWrongAuth ? 
                    <p className="auth__input-block-hint">Проверьте пароль</p> :
                    <></>
                }   
                <img 
                    className="auth__input-block-svg"
                    src={eyeIcon} 
                    alt="Иконка глаза" 
                    onClick={() => setIsShowPassword(!isShowPassword)}
                />       
            </div>
            <button className="auth__btn" onClick={handleLogin}>Войти</button>
            <p className="auth__not-auth">Нет аккаунта?
                <Link className="auth__auth" to={'/auth/register'}> Зарегистрироваться</Link>
            </p>
            <p className="auth__not-auth">Не хотите регистрироваться? <Link className="auth__auth" to={'/catalog'}>Войти как гость</Link></p>
        </div>
    )
}

export default Login