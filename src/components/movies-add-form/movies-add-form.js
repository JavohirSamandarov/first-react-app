import { Component } from 'react'
import './movies-add-form.css'

class MoviesAddForm extends Component {
    constructor(props) {
        super(props)
        this.state = { name: '', viewers: '' }
    }

    changeHandlerInput = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        })
    }

    addFormHandler = (e) => {
        e.preventDefault()
        if (!this.state.name.trim() || !this.state.viewers.trim()) return
        this.props.addForm({
            name: this.state.name,
            viewers: this.state.viewers,
        })
        this.setState({
            name: '',
            viewers: '',
        })
    }

    render() {
        const { name, viewers } = this.state

        return (
            <div className='movies-add-form'>
                <h3>Yangi kino qo'shish</h3>
                <form
                    className='add-form d-flex'
                    onSubmit={this.addFormHandler}
                >
                    <input
                        onChange={this.changeHandlerInput}
                        type='text'
                        name='name'
                        value={name}
                        className='form-control new-post-label'
                        placeholder='Qanday kino?'
                    />
                    <input
                        onChange={this.changeHandlerInput}
                        type='text'
                        name='viewers'
                        value={viewers}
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
}

export default MoviesAddForm
