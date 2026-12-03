import { useSelector, useDispatch } from "react-redux";
import { BsBookmarkStarFill, BsBookmarkStar, BsTrash, BsPencilSquare, BsShuffle, BsCloud } from 'react-icons/bs'
import { deleteBook, selectBooks, toggleFavorite } from "../../redux/slices/bookSlice";
import { selectTitleFilter, selectAuthorFilter, selectOnlyFavoriteFilter } from "../../redux/slices/filterSlice";
import './BookList.css';

const SOURCE_ICONS = {
    manual: BsPencilSquare,
    random: BsShuffle,
    api: BsCloud,
}

const SOURCE_LABELS = {
    manual: 'Source: added manually',
    random: 'Source: added randomly',
    api: 'Source: loaded via API',
}

const BookList = () => {
    const books = useSelector(selectBooks)
    const titleFilter = useSelector(selectTitleFilter)
    const authorFilter = useSelector(selectAuthorFilter)
    const onlyFavoriteFilter = useSelector(selectOnlyFavoriteFilter)

    const highlightMatch = (text, filter) => {
        if(!filter) return text

        const regex = new RegExp(`(${filter})`, 'gi')

        return text.split(regex).map((substring, i) => {
            if (substring.toLowerCase() === filter.toLowerCase()) 
                return (<span key={i} className="highlight">{substring}</span>)

            return substring
        })
    }

    const dispatch = useDispatch();

    const filterBooks = books.filter((book) => {
        const titleMatch = book.title.toLowerCase().includes(titleFilter.toLowerCase())
        const authorMatch = book.author.toLowerCase().includes(authorFilter.toLowerCase())
        const favoriteMatch = onlyFavoriteFilter ? book.isFavorite : true

        return titleMatch && authorMatch && favoriteMatch
    })

    return(
        <div className="app-block book-list">
            <h2>Book list</h2>
            {books.length === 0 ? (
                <p>No books available</p>
            ) : filterBooks.length === 0 ? (
                <p>No books found</p>
            ) : (
                <ul>
                    {filterBooks.map((book, i) => {
                        const SourceIcon = SOURCE_ICONS[book.source]

                        return (
                        <li key={book.id}>
                            <div className="book-info">
                                {++i}. {highlightMatch(book.title, titleFilter)} by <strong>{highlightMatch(book.author, authorFilter)}</strong>
                                {SourceIcon && (
                                    <span className="source-icon" title={SOURCE_LABELS[book.source]}>
                                        <SourceIcon />
                                    </span>
                                )}
                            </div>
                            <div className="book-actions">
                                {book.isFavorite ? (
                                       <BsBookmarkStarFill onClick={() => dispatch(toggleFavorite(book.id))} className="star-icon star-icon--filled" />
                                    ) : (
                                       <BsBookmarkStar onClick={() => dispatch(toggleFavorite(book.id))} className="star-icon" /> 
                                    )}
                                <button
                                    type="button"
                                    className="delete-button"
                                    aria-label="Delete book"
                                    onClick={() => dispatch(deleteBook(book.id))}
                                >
                                    <BsTrash />
                                </button>
                            </div>
                        </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )
}

export default BookList;