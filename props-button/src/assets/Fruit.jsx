function Fruit(props) {
    return(
        <>
        <ul>
            {props.item.map((v,i)=>{
                return <li key={i}>{v}</li>
            })}
        </ul>
        
        </>
    )
}

export default Fruit