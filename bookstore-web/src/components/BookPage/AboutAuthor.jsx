import "./AboutAuthor.css"

function AboutAuthor({author}){
    return (
        <div className="about-author">
            <p className="about-author__title">{author.surname} {author.name}</p>
            <p className="about-author__content">{author.biography}</p>
        </div>
    )
}

export default AboutAuthor