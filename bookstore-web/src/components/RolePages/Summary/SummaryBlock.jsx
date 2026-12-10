function SummaryBlock({count, content}){
    return(
        <div className="summary__content-block">
            <p className="summary__content-block-count">{count}</p>
            <p className="summary__content-block-text">{content}</p>
        </div>
    )
}

export default SummaryBlock
