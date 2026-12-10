import "./NavigationListCards.css";

function NavButton({text, isActive = false, onClick, disabled = false}){
    return(
        <button
            className={isActive ? "nav-list-cards__content-nav-btn-active" : "nav-list-cards__content-nav-btn"}
            onClick={onClick}
            type="button"
            disabled={disabled}
        >{text}</button>
    )
}

export default NavButton
