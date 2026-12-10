import "../Summary.css"
import SummaryBooks from "./SummaryBooks"
import SummaryBooksAvailable from "./SummaryBooksAvailable"
import SummaryBooksNotAvailable from "./SummaryBooksNotAvailable"

function SummaryAdmin(){
    return(
        <div className="summary">
            <SummaryBooks />
            <SummaryBooksAvailable />
            <SummaryBooksNotAvailable />
        </div>
    )
}

export default SummaryAdmin
