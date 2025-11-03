import { useContext, useState } from 'react'
import './movies-add-form.scss'
import { Context } from '../../context'
import { type } from '@testing-library/user-event/dist/type'

const MoviesAddForm = () => {
    const [state, setState] = useState({ name: '', viewers: '' })

    const { _, dispatch } = useContext(Context)

    const changeHandlerInput = (e) => {
        setState({ ...state, [e.target.name]: e.target.value })
    }

    const addFormHandler = (e) => {
        e.preventDefault()
        if (state.name === '' || state.viewers === '') return
        const data = { name: state.name, viewers: state.viewers }
        dispatch({ type: 'ADD_FORM', payload: data })
        setState({ name: '', viewers: '' })
    }

    return (
        <div className='movies-add-form'>
            <h3>Yangi kino qo'shish</h3>
            <form className='add-form d-flex' onSubmit={addFormHandler}>
                <input
                    onChange={changeHandlerInput}
                    type='text'
                    name='name'
                    value={state.name}
                    className='form-control new-post-label'
                    placeholder='Qanday kino?'
                />
                <input
                    onChange={changeHandlerInput}
                    type='text'
                    name='viewers'
                    value={state.viewers}
                    className='form-control new-post-label'
                    placeholder='Nechi marotaba korilgan?'
                />
                <button type='submit' className='btn btn-outline-dark'>
                    Qo'shish
                </button>
            </form>
        </div>
    )
}

export default MoviesAddForm
