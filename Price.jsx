export default function Price({oldprice, newprice}){
    let styles = {
        backgroundColor : 'Yellow',
        color : 'black'
    }
    let style1 = {textDecorationLine : 'line-through'}
    return(
        <div style={styles}>
            <span style={style1}>{oldprice}</span>
            &nbsp;&nbsp;
            <span>{newprice}</span>
        </div>
    )
}


/* rendering Array 
function App() { 
  return (
    <div> 
      <Title info="zoya" price="2000" features={["hi tech", "fast"]}/>
      <Title info="xyx" price="34567" features={["slow", "old"]}/>
      <Title info="zaynna" price="8923" features={["high demand", "new"]}/>
    </div>
  )
}
 */
