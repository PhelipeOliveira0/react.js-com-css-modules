import style from './dailyBudget.module.css'

const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function DailyBudget(props){
    return(
        <p className={style.dailyBudget}>
            {formatter.format(props.value)}
        </p>
    )
}