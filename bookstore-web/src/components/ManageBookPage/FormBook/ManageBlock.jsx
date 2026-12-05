import { useEffect, useRef, useState } from "react"
import GenreList from "../../../components/Catalog/Filters/GenreList"
import "./ManageBlock.css"
import InputField from "./InputField"
import Info from "../InfoBlock/Info"
import { Link, useNavigate, useParams } from "react-router-dom"
import api from "../../../api"

function ManageBlock(){
    const {id} = useParams() 
    const navigate = useNavigate()
    const refInput = useRef(null)
    const[uncorrectField, setUncorrectField] = useState(null)
    const[authorInput, setAuthorInput] = useState('');
    const[authorBiograhy, setAuthorBiograhy] = useState('')
    const[coverFile, setCoverFile] = useState(null);
    const[coverIsLoaded, setCoverIsLoaded] = useState(false)
    const[genreId, setGenreId] = useState("-1")

    const [book, setBook] = useState({
        id: null,
        title: '',
        desc: '',
        author: {
            name: '',
            surname: '',
            biography: ''
        },
        price: '',
        genre: {
            id: '',
            name: ''
        },
        isbn: '',
        year: ''
    });

    
    useEffect(() =>{
        if(!id) return;

        api.get(`/books/${id}`)
            .then(resp => {
                setBook(resp.data)

                if(resp.data.author.name != null){
                    setAuthorInput(resp.data.author.name + " " + resp.data.author.surname)
                    setAuthorBiograhy(resp.data.author.biography)
                }
                if(resp.data.genre != null){
                    setGenreId(resp.data.genre.id.toString());
                }
            })
            .catch(err => console.error(err))
    }, [])

    // useEffect(() => {
    //     if (book && Object.keys(book).length > 0) {
    //         console.log("Стейт book обновился:", book);
    //     }
    // }, [book]); // Срабатывает каждый раз, когда меняется book

    const handleChange = (field, value) => {
        if(uncorrectField === field){
            setUncorrectField(null)
        }
        setBook(prev => ({
            ...prev,
            [field]: value
        }));
    }

    const handleRefInput = () => {
        refInput.current.click()
    }

    const handleAuthorData = (e) => {
        if(uncorrectField === "author"){
            setUncorrectField(null)
        }
        setAuthorInput(e.target.value);
    }

    const handleSelectedGenre = (genreObj) => {
        setBook(prev => ({
            ...prev,
            genre: genreObj
        }));
        setGenreId(genreObj.id.toString());
    }

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setCoverFile(file);
            setCoverIsLoaded(true)
        }
    }

    function isValidInput(){
        if(book.title === null || book.title.trim() == '' || book.title === undefined || book.title.trim().length >= 50){
            setUncorrectField("title")
            return false;
        }
        if(book.price > 1000000 || book.price <= 0){
            setUncorrectField("price")
            return false;
        }
        if(book.year < 1400 || book.year > 2027){
             setUncorrectField("year")
            return false;
        }
        if(book.isbn.trim().length >= 20 || book.isbn.trim() === '' || book.isbn === null || book.isbn === undefined){
            setUncorrectField("isbn")
            return false;
        }
        if(book.desc.trim().length === 0){
            setUncorrectField("desc")
            return false;
        }

        return true;
    }

    const handleBookDelete = () => {
        api.delete(`/books/delete/${id}`)
            .then(resp => navigate('/admin'))
            .catch(err => console.error(err))
    }

    const handlePublishBook = () => {

        if(!isValidInput()){
            console.warn("Валидация не прошла! Виновато поле = " + uncorrectField)
            return;
        }

        const formData = new FormData();
        const parts = authorInput.trim().split(' ');
    
        const finalAuthor = {
            name: parts[0] || '',
            surname: parts.slice(1).join(' ') || '',
            biography: authorBiograhy
        };

        const bookToSend = {
            ...book,
            author: finalAuthor
        };

        formData.append(
            'book', 
            new Blob([JSON.stringify(bookToSend)], { type: 'application/json' })
        );

        if(coverFile){
            formData.append('cover', coverFile)
        }

        if(id){
            api.patch("/books/update", formData)
                .then(resp => {
                    console.log(resp.data);
                    navigate('/admin')
                })
                .catch(err => console.log(err))

            
            return;
        }

        api.post("/books/create", formData)
            .then(resp => {
                console.log(resp.data);
                navigate('/admin')
            })
            .catch(err => console.log(err))
    }

    return(
        <div className="wrapper">
            <div className="form">
                <div className="form__two-inputs">
                    <InputField 
                        title={"Название"} 
                        value={book.title}
                        uncorrectState={uncorrectField === "title"}
                        onChange={(e) => handleChange('title', e.target.value)}
                        placeholder={"Например, Исскуство замечать"} 
                        isRequired={true}/>
                    <InputField
                        title={"Автор"}
                        value={authorInput}
                        onChange={handleAuthorData}
                        placeholder={"Имя и фамиллия автора"}/>
                </div>

                <div className="form__two-inputs">
                    <div className="filters__content-item-filter">
                        <p className="form__two-inputs-title">Жанр</p>
                        <GenreList
                            key={book.id}
                            initSelected={genreId}
                            widthNum={384} 
                            handleSelected={handleSelectedGenre}
                        />
                    </div>
                    <InputField
                        title={"Цена, ₽"}
                        placeholder={"1488"}
                        value={book.price}
                        uncorrectState={uncorrectField === "price"}
                        onChange={(e) => handleChange('price', e.target.value)}
                        type={"number"}
                        isRequired={true}/>
                </div>

                <div className="form__two-inputs">
                    <InputField 
                        title={"ISBN"} 
                        value={book.isbn}
                        uncorrectState={uncorrectField === "isbn"}
                        onChange={(e) => handleChange('isbn', e.target.value)}
                        placeholder={"978-..."} 
                        isRequired={true}
                        isDisabled={id ? true : false}/>
                    <InputField 
                        title={"Год издания"} 
                        type={"number"}
                        uncorrectState={uncorrectField === "year"}
                        value={book.year}
                        onChange={(e) => handleChange('year', e.target.value)}
                        placeholder={"Например, 2024"} 
                        isRequired={true}/>
                </div>
                
                <div className="form__desc">
                    <p className="form__two-inputs-title">Описание *</p>
                    <textarea 
                        value={book.desc}
                        onChange={(e) => handleChange('desc', e.target.value)} 
                        className={uncorrectField === "desc" ? "input-desc-failed" : "input-desc"} 
                        type="text" 
                        placeholder="О чем книга и кому она будет интересна?"/>
                    <p className="form__desc-hint">До 2000 символов</p>
                    {uncorrectField === "desc" ? <p className="input-failed-hint">Поле заполнено неверно!</p> : <></>}
                </div>

                <div className="form__desc">
                    <p className="form__two-inputs-title">Биография автора</p>
                    <textarea 
                        value={authorBiograhy}
                        onChange={(e) => setAuthorBiograhy(e.target.value)} 
                        className={uncorrectField === "desc" ? "input-desc-failed" : "input-desc"} 
                        type="text" 
                        placeholder="Расскажите про жизнь автора"/>
                    <p className="form__desc-hint">До 2000 символов</p>
                </div>

                <div className="form__two-inputs-cover-uploader">
                    <p className="form__two-inputs-title">Обложка</p>

                    <div className={coverIsLoaded ? "form__dropzone-selected" : "form__dropzone"}>
                        <div className="form__dropzone-hints">
                            <p className="form__dropzone-hints-title">
                                {coverIsLoaded ? coverFile.name : "Выберите обложку для публикации"}
                            </p>
                            <p className="form__dropzone-hints-content">
                                {coverIsLoaded ? "Файл успешно загружен!" : "JPG или PNG до 5 МБ, рекомендуем 2:3"}
                            </p>
                        </div>

                        <input className="form__dropzone-input"
                            ref={refInput}
                            onChange={handleFileChange}
                            type="file"
                            accept="image/*"/>
                        <button 
                            onClick={handleRefInput} 
                            className="form__choose-file-btn"
                            type="button">
                                Выбрать файл
                        </button>
                    </div>

                </div>

                <p className="form__required-field-hint">* Обязательные поля. Статус добавленной книги будет установлен как "В наличии".</p>
            
                <div className="form__submit-btns">
                    <button 
                        onClick={handlePublishBook} 
                        className="form__submit-btns-submit">
                        Опубликовать книгу</button>
                    <Link to={"/admin"}>
                        <button className="form__submit-btns-cancel">Отмена</button>
                    </Link>
                    {id ?
                        <button 
                            className="form__submit-btns-submit"
                            onClick={handleBookDelete}
                            >Удалить книгу</button> 
                            : <></>}
                </div>
            </div>

            <Info/>
        </div>
    )
}

export default ManageBlock