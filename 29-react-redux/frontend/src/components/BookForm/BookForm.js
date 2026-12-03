import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaSpinner } from "react-icons/fa"
import { fetchBook, addBook, selectIsLoadingViaAPI } from "../../redux/slices/bookSlice";
import { setError } from "../../redux/slices/errorSlice";
import createBookWithID from "../../utils/createBookWithID";
import booksData from '../../data/books.json'
import './BookForm.css';

const BookForm = () => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const isLoadingViaAPI = useSelector(selectIsLoadingViaAPI)
    const dispatch = useDispatch();  

    const handleSubmit = (e) => {
        e.preventDefault()

        if (title && author) {
            const book = createBookWithID({ title, author }, 'manual')

            dispatch(addBook(book))

            setTitle('')
            setAuthor('')
        } else {
            dispatch(setError('Не заполнены поля'))
        }
    }

    const handleAddRandomBook = () => {
        const randomIndex = Math.floor(Math.random() * booksData.length)
        const randomBook = booksData[randomIndex]

        const randomBookWithId = createBookWithID(randomBook, 'random')

        dispatch(addBook(randomBookWithId))
    }


    const handleAddRandomBookViaAPI = () => {
        // try {
        //     setIsLoading(true)
        //     await dispatch(fetchBook('http://localhost:4000/random-book-delyaed'))   
        // } finally {
        //     setIsLoading(false)
        // }
        dispatch(fetchBook('http://localhost:4000/random-book-delyaed')) 
    }


    return(
        <div className="app-block book-form">
            <h2>Add a New Book</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title: </label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                 <div>
                    <label htmlFor="author">Author: </label>
                    <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)} />
                </div>
                <div className="book-form-actions">
                    <button type="submit">Add book</button>
                    <button type="button" onClick={handleAddRandomBook}>Add random</button> 
                    <button type="button" onClick={handleAddRandomBookViaAPI} disabled={isLoadingViaAPI}>
                        {isLoadingViaAPI ? (
                            <>
                                <span>Loading...</span>
                                <FaSpinner className="spinner" />
                            </>
                        ) : 'Add random via API'}
                
                        </button> 
                </div>
            </form>
        </div>
    )
}

export default BookForm;