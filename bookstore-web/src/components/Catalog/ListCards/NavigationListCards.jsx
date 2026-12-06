import NavButton from "./NavButton";

import "./NavigationListCards.css";

function NavigationListCards({books, page, onPageChange, booksToShow, startIndex, itemLabel="книг"}){
    let countPages = Math.ceil(books.length / 10)
    let pagesArray = [];

    if(countPages <= 5){
        for (let i = 1; i <= countPages; i++) {
            pagesArray.push(i);
        }
    }
    else{
        if(page <= 3){
            pagesArray = [1,2,3,'...',countPages];
        }
        else if(page >= countPages - 2){
            pagesArray = [1, '...', countPages - 2, countPages - 1, countPages];
        }
        else{
            pagesArray = [1, '...', page - 1, page, page + 1, '...', countPages];
        }
    }

    function prevPage(){
        if(page - 1 <= 0) return;
        onPageChange(page-1)
    }

    function nextPage(){
        if(page + 1 > countPages) return;
        onPageChange(page+1)
    }

    return(
        <div className="nav-list-cards">
            <div className="nav-list-cards__content">
                <p className="nav-list-cards__content-p">
                    Показано {booksToShow.length > 0 ? startIndex + 1 : 0}-{startIndex + booksToShow.length} из {books.length} {itemLabel}
                </p>
                <div className="nav-list-cards__content-btns">
                    <NavButton text={"Назад"} onClick={prevPage} />
                    
                    {pagesArray.map((item, index) => {
                        if(item === '...'){
                            return <span key={`dots-${index}`} className="paggination-dots">...</span>
                        }
                        return(
                            <NavButton 
                                key={item}
                                text={item}
                                onClick={() => onPageChange(item)}
                                isActive={page === item}
                                />
                        )
                    })}

                    <NavButton text={"Далее"} onClick={nextPage}/>
                </div>
            </div>
        </div>
    )
}

export default NavigationListCards