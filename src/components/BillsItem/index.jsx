import { IconBank } from '../Icons'
import style from './billsItem.module.css'

const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function BillsItem(props){
    return(
        <div className={style.banks}>
            <p><IconBank/>{props.bank.nome}</p>
            
            <div className='value'>
                <p className={style.title}>Saldo</p>
                <p>{formatter.format(props.bank.value)}</p>
            </div>
        </div>
    )
}