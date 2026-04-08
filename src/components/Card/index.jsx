import style from './card.module.css';

function Card (props){
    return(
        <div className={style.card}>
            {props.children}
        </div>
    )
}

function CardHeader (props){
    return(
        <div className={style.header}>
            {props.children}
        </div>
    )
}

function CardBody (props){
    return(
        <div className={style.body}>
            {props.children}
        </div>
    )
}

Card.Header = CardHeader;
Card.Body = CardBody;

export default Card;