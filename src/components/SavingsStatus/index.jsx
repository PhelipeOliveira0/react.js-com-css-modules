import style from './savingsStatus.module.css';
import { IconSavings } from '../Icons';
import { ProgressBar } from '../ProgressBar';

export function SavingsStatus(props){
    return(
        <div className={style.container}>
            <p className={style.text}><IconSavings/> Economizar</p>
            <ProgressBar percent={props.percent}/>
        </div>
    )
}