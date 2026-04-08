import style from './transactionItem.module.css'

const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function TransactionItem(porps){

    const detailsClassName = porps.item.value >= 0 ? style.income : style.expense 
    return(
        <div className={style.transaction}>
            <div className={[style.details, detailsClassName].join(' ')}>
                <p>{porps.item.description}</p>
                <p>{formatter.format(porps.item.value)}</p>
            </div>
            <div className={style.date}>
                {new Date(porps.item.date).toLocaleDateString('pt-BR')}
            </div>
        </div>
    )
}