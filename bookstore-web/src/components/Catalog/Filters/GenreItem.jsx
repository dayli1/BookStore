function GenreItem({genreItem}){
    return(
        <option value={genreItem.id}>{genreItem.name}</option>
    )
}

export default GenreItem
