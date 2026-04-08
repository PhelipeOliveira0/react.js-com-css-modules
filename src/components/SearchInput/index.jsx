import { IconSearch } from '../Icons'
import style from './searchInput.module.css'

export function SearchInput(props){
    return (
        <div className={style.container}>
            <label htmlFor="inputSearch">
                <IconSearch/>
            </label>
            <input type="text" id='inputSearch' className={style.input} {...props}/>
        </div>
    )
}