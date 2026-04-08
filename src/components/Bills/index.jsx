import { BillsItem } from '../BillsItem'
import { Button } from '../Button'
import { IconBank, IconWallet } from '../Icons'
import style from './bills.module.css'

const banks = [
    {
        'nome': "Banco1",
        'value': 1200
    },
    {
        'nome': "Banco2",
        'value': 800
    },
    {
        'nome': "Banco3",
        'value': 1800
    }
]

export function Bills(props){
    return(
        <div className={style.banks}>
            <ul className={style.list}>
                {banks.map((bank, index)=>{
                    return (
                        <li key={index}>
                        <BillsItem bank={bank}/>
                    </li>
                    )
                })}
            </ul>
            <div className={style.actions}>
                <Button><IconWallet/>Adicionar conta</Button>
            </div>
        </div>
    )
}