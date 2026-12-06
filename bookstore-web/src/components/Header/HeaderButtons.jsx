import { useNavigate } from 'react-router-dom';
import { useAuth } from "../Contexts/AuthProvider";

import "./Header.css"
import Button from '../UI/Button/Button';

function HeaderButtons(){
    const navigate = useNavigate()
    const { user, isLoading, logout } = useAuth()

    if(isLoading){
        return (<p>Загрузка...</p>)
    }

    const handleLogout = () => {
       logout();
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