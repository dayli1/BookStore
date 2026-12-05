import { useEffect, useState } from 'react';
import './Header.css';
import { NavLink } from 'react-router-dom';
import api from '../../api';

function HeaderNavigation() {
    const[user, setUser] = useState(null)

    useEffect(()=>{
        api.get('/auth/me')
            .then(resp => {
                if(resp.data == null) {
                    setUser(null)
                }
                else {
                    setUser(resp.data)
                }
            })
            .catch(err => {
                if(err.response?.status == 401){
                    console.error(err)
                }
                setUser(null)
            })
    }, [])

    return (
        <ul className='header__ul'>
            <li>
                <NavLink 
                    to="/catalog" 
                    className={({ isActive }) => isActive ? 'active' : ''}>
                    Каталог
                </NavLink>
            </li>

            {(user != null) ? <li>
                    <NavLink 
                        to="/bought-books"
                        className={({ isActive }) => isActive ? 'active' : ''}>
                        Купленные книги
                    </NavLink>
                </li> : <></>
            }

            {(user != null && user.role?.id == 2) ? 
                <li>
                    <NavLink 
                        to="/admin"
                        className={({ isActive }) => isActive ? 'active' : ''}>
                        Администрирование
                    </NavLink>
                </li> : <></>
            }

            {(user != null && user.role?.id == 2) ? 
                <li>
                    <NavLink 
                        to="/manage-order"
                        className={({ isActive }) => isActive ? 'active' : ''}>
                        Управление заказами
                    </NavLink>
                </li> : <></>
            }
        </ul>
    )
}

export default HeaderNavigation;