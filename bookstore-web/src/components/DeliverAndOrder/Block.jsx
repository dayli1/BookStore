import "./Block.css"

function Block({title, content}){
    return(
        <div className="block">
            <p className="block__title">{title}</p>
            <p className="block__content">{content}</p>
        </div>
    )
}

export default Block
