import logo from './../../assets/logo.png';
import style from './aside.module.css';

export function Aside(){
    return(
        <aside className={style.aside}>
            <img className={style.img} src={logo}></img>
            <footer className={style.footer}>
                Desenvolvido para pratica de css module com o react.js
            </footer>
        </aside>
    )
}