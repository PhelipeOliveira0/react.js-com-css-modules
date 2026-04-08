import style from './button.module.css';

export function Button(props){
    return(
        <button {...props} className={style.btn}>{props.children}</button>
    )
}