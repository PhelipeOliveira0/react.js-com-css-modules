import style from './container.module.css';


export function Container (props){
    return(
        <div className={style.container}>
            {props.children}
        </div>
    )
}