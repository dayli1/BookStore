import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from "../../api";

import "./Header.css"
import Button from '../UI/Button/Button';


function HeaderButtons(){
     const navigate = useNavigate()
    const[user, setUser] = useState(null)
    
    useEffect(()=>{
        api.get("/auth/me")
            .then(resp => setUser(resp.data))
            .catch(err => console.error(err))
    }, [])

    const handleLogout = () => {
        api.post("/auth/logout")
            .then(resp => {
                setUser(null) 
                navigate('/auth/login')
            })
            .catch(err => console.error(err))
    }

    const showWelcomeForm = (userName, isLogin) => {
        return (
            <div className='header__welcome'>
                <p className='header__welcome-title'>Добро пожаловать, {userName}!</p>
                {isLogin ? 
                    <Button 
                        onClick={()=>handleLogout()}
                        children={"Выйти"}/> 
                        : 
                    <Button 
                        onClick={() => navigate('/auth/login')}
                        children={"Войти"}/>}
            </div>
        )
    }

    return(
        <>
            {user == null || !user.email ? 
                showWelcomeForm("Гость", false) : 
                showWelcomeForm(user.email, true)}
        </>
    )
}

export default HeaderButtons