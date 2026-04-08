import style from './progressBar.module.css';

export function ProgressBar(props){
    return(
        <div className={style.wrapper}>
            <div className={style.filled} style={{width: `${props.percent}%`}}>{props.percent}%</div>
        </div>
    )
}