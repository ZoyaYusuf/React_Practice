import { useState } from "react";

export default function LikeBtn(){
    let count = true;  
    let[islike,Setislike] = useState(false); //declare state
    
    function Like(){
        Setislike(!islike) ; 
    }
    let likeStyle = { color : "red"};
    return (
        <div onClick={Like}>
            {
                islike ? <div><i className="fa-solid fa-heart" style={likeStyle}></i></div> : <div><i className="fa-regular fa-heart"></i></div>
            }
            
        </div>
        ) 
    }