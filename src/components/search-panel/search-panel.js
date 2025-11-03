import { useContext, useState } from 'react'
import './search-panel.scss'
import { Context } from '../../context'

const SearchPanel = () => {
    const [term, setTerm] = useState('')
    const { state, dispatch } = useContext(Context)

    const updateTermHandler = (e) => {
        const newTerm = e.target.value.toLowerCase()
        setTerm(newTerm)
        dispatch({ type: 'ON_TERM', payload: term })
    }

    return (
        <input
            type='text'
            className='form-control search-input'
            placeholder='Kionlarni qidirish'
            onChange={updateTermHandler}
            value={term}
        />
    )
}

export default SearchPanel
