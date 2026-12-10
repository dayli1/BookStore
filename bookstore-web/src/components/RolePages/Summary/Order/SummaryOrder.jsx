import "../Summary.css"
import SummaryOrderClosed from "./SummaryOrderClosed"
import SummaryOrderOpen from "./SummaryOrderOpen"
import SummaryOrderRefused from "./SummaryOrderRefused"

function SummaryOrder(){
    return(
        <div className="summary">
            <SummaryOrderOpen />
            <SummaryOrderClosed />
            <SummaryOrderRefused />
        </div>
    )
}

export default SummaryOrder
