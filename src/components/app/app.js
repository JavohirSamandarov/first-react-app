import './app.css'
import AppInfo from '../app-info/app-info'
import SearchPanel from '../search-panel/search-panel'
import AppFilter from '../app-filter/app-filter'
import MovieList from '../movie-list/movie-list'
import MoviesAddForm from '../movies-add-form/movies-add-form'
import { Component } from 'react'
import { v4 as uuidv4 } from 'uuid'

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            data: [
                {
                    name: 'Empire of Osman',
                    viewers: 989,
                    favourite: false,
                    like: false,
                    id: 1,
                },
                {
                    name: 'Ertugrul',
                    viewers: 770,
                    favourite: false,
                    like: false,
                    id: 2,
                },
                {
                    name: 'Osman',
                    viewers: 1091,
                    favourite: false,
                    like: false,
                    id: 3,
                },
            ],
            term: '',
            filter: 'all',
        }
    }

    onDelete = (id) => {
        this.setState(({ data }) => {
            // const index = data.findIndex((c) => c.id === id)
            // data.slice(index, 1)        // Mutable - o'zgarmas

            const newArr = data.filter((c) => c.id !== id)
            return {
                data: newArr,
            }
        })
    }

    addForm = (item) => {
        const newItem = {
            name: item.name,
            viewers: item.viewers,
            id: uuidv4(),
            favourite: false,
            like: false,
        }
        this.setState(({ data }) => {
            const newArr = [...data, newItem]
            return {
                data: newArr,
            }
        })
    }

    onToggleProp = (id, prop) => {
        this.setState(({ data }) => {
            const newArr = data.map((item) => {
                if (item.id === id) {
                    return { ...item, [prop]: !item[prop] }
                }
                return item
            })

            return {
                data: newArr,
            }
        })
    }

    searchHandler = (arr, term) => {
        if (term.length === 0) {
            return arr
        }
        return arr.filter((c) => c.name.toLowerCase().indexOf(term) > -1)
    }

    filterHandler = (arr, filter) => {
        switch (filter) {
            case 'popular':
                return arr.filter((c) => c.like)
            case 'moreviewers':
                return arr.filter((c) => c.viewers > 800)
            default:
                return arr
        }
    }

    updateTermHandler = (term) => this.setState({ term })

    updateFilterHandler = (filter) => this.setState({ filter })

    render() {
        const { data, term, filter } = this.state
        const allMoviesCount = data.length
        const favouriteMoviesCount = data.filter((c) => c.favourite).length
        const visibleData = this.filterHandler(
            this.searchHandler(data, term),
            filter
        )
        return (
            <div className='app font-monospace'>
                <div className='content'>
                    <AppInfo
                        allMoviesCount={allMoviesCount}
                        favouriteMoviesCount={favouriteMoviesCount}
                    />
                    <div className='search-panel'>
                        <SearchPanel
                            updateTermHandler={this.updateTermHandler}
                        />
                        <AppFilter
                            filter={filter}
                            updateFilterHandler={this.updateFilterHandler}
                        />
                    </div>
                    <MovieList
                        data={visibleData}
                        onToggleProp={this.onToggleProp}
                        onDelete={this.onDelete}
                    />
                    <MoviesAddForm addForm={this.addForm} />
                </div>
            </div>
        )
    }
}

export default App
