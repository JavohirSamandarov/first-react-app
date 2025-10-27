import { Component } from 'react'
import './search-panel.css'

class SearchPanel extends Component {
    constructor(props) {
        super(props)
        this.state = { term: '' }
    }

    updateTermHandler = (e) => {
        this.setState({ term: e.target.value.toLowerCase() })
        this.props.updateTermHandler(e.target.value.toLowerCase())
    }

    render() {
        return (
            <input
                type='text'
                className='form-control search-input'
                placeholder='Kionlarni qidirish'
                onChange={this.updateTermHandler}
                value={this.state.term}
            />
        )
    }
}

export default SearchPanel
