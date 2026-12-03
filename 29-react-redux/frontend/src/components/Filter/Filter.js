import { useDispatch, useSelector } from "react-redux";
import { setTitleFilter, selectTitleFilter, setAuthorFilter, selectAuthorFilter, setOnlyFavoriteFilter, selectOnlyFavoriteFilter, resetFilters } from "../../redux/slices/filterSlice";
import './Filter.css';

const Filter = () => {
    const dispatch = useDispatch()
    const titleFilter = useSelector(selectTitleFilter)
    const authorFilter = useSelector(selectAuthorFilter)
    const onlyFavoriteFilter = useSelector(selectOnlyFavoriteFilter)
    
    return(
        <div className="app-block filter">
            <h2>Filters</h2>
            <div className="filter-row">
                <div className="filter-group">
                    <input value={titleFilter} onChange={(e) => dispatch(setTitleFilter(e.target.value))} type="text" placeholder="Filter by title..." />
                </div>
                <div className="filter-group">
                    <input value={authorFilter} onChange={(e) => dispatch(setAuthorFilter(e.target.value))} type="text" placeholder="Filter by author..." />
                </div>
                <div className="filter-group filter-group--checkbox">
                    <label>
                        <input checked={onlyFavoriteFilter} onChange={() => dispatch(setOnlyFavoriteFilter())} type="checkbox" />
                        Only Favorite
                    </label>
                </div>
                <button type="button" onClick={() => dispatch(resetFilters())}>Reset Filters</button>
            </div>
        </div>
    )
}

export default Filter;  