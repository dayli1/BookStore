function SortItem({sortItem}){
    return(
        <option value={sortItem.id}>{sortItem.name}</option>
    )
}

export default SortItem
