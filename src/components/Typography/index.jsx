import style from './Typography.module.css';

const tags = {
    h1: 'h1',
    h2: 'h2',
    body: 'p',
}

export function Typography(props){

    const Component = tags[props.variant] || 'p';
    const varianteClass = style[props.variant] || style.p;
     return(
        <Component className={varianteClass}>
            {props.children}
        </Component>
     )
}