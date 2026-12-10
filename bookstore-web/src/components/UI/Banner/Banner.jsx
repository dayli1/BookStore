import "./Banner.css"

function Banner({topText, middleText, bottomText, children, fontSize = "48px"}){
    return(
        <div className="banner">
            <div className='banner__left'>
                <p className='left__top'>{topText}</p>
                <p className='left__middle' style={{fontSize: fontSize}}>{middleText}</p>
                <p className="left__bottom">{bottomText}</p>
            </div>
            <div className="banner__right">
                {children}
            </div>
        </div>
    )
}

export default Banner
