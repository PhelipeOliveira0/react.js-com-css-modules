import style from './main.module.css'

export function Main(props){
    return(
        <main className={style.main}>
            {props.children}
        </main>
    )
}