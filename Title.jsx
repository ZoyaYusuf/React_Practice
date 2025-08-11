import "./Title.css";

function Title({name, color}){
    let style1 = {backgroundColor : color}; 
    return(
        <div style={style1}>
        <h1>Hello {name}</h1>
        <p>Color is {color}</p>
        </div>
    )
}

export default Title;



/* rendering Array 
function Title({info,price,features}){
  return ( 
    <>
          <h1 className="Title"> {info} </h1>
          <p className="Title">  {price/3} </p>
          <p>
          { 
          features.map( (f) => <li>{f}</li> )
          }
          </p>
    </>
  )
} 
*/


/* Conditional Color
function Title({price}){
    let styles = { backgroundColor : price>300 ? "red" : ""};
    return(
        <div className="Title" style={styles}>
            <h1>Hello</h1>
            <h2>{price}</h2>
        </div>
    )
}
*/