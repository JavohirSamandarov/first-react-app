import MovieListItem from '../movie-list-item/movie-list-item'
import { useContext } from 'react'
import { Context } from '../../context'
import { filterHandler, searchHandler } from '../../utilities/data'

import './movie-list.scss'

const MovieList = ({ onDelete, onToggleProp }) => {
    const { state } = useContext(Context)

    const data = filterHandler(
        searchHandler(state.data, state.term),
        state.filter
    )

    return (
        <ul className='movie-list'>
            {data.map((item) => (
                <MovieListItem
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    viewers={item.viewers}
                    like={item.like}
                    favourite={item.favourite}
                />
            ))}
        </ul>
    )
}

export default MovieList
