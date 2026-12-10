import './Header.css';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../Contexts/AuthProvider';

function HeaderNavigation() {
    const { user } = useAuth()

    return (
        <ul className='header__ul'>
            <li>
                <NavLink
                    to="/catalog"
                    className={({ isActive }) => isActive ? 'active' : ''}>
                    Каталог
                </NavLink>
            </li>

            {user != null ? (
                <li>
                    <NavLink
                        to="/bought-books"
                        className={({ isActive }) => isActive ? 'active' : ''}>
                        Купленные книги
                    </NavLink>
                </li>
            ) : null}

            {user != null && user.role?.id === 2 ? (
                <li>
                    <NavLink
                        to="/admin"
                        className={({ isActive }) => isActive ? 'active' : ''}>
                        Администрирование
                    </NavLink>
                </li>
            ) : null}

            {user != null && user.role?.id === 2 ? (
                <li>
                    <NavLink
                        to="/manage-order"
                        className={({ isActive }) => isActive ? 'active' : ''}>
                        Управление заказами
                    </NavLink>
                </li>
            ) : null}
        </ul>
    )
}

export default HeaderNavigation;
