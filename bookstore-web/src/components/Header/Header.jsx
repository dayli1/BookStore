import HeaderNavigation from './HeaderNavigation';
import HeaderButtons from './HeaderButtons';

import "./Header.css"

function Header(){
    return(
        <div className="header">
            <p className='logo'>Книголист</p>
            <HeaderNavigation/>
            <HeaderButtons/>
        </div>
    )
}

export default Header
