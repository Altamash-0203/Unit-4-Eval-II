import axios from "axios";
import React, { useEffect, useState } from "react";
import RepoCard from "./RepoCard";

function SearchBar(){
    const [find,setFind]=useState("")
    const [fetch,setFetch]=useState(false)
    const [theme,settheme]=useState(true)

    // const [user,setUser]=useState(["buildweek-repo","assignment-repo"])




    return(
        <div>
        <div  className="flex justify-between items-center p-2 bg-blue-300 gap-2.5 shadow-xl shadow-blue-500">
         <div>
            <input type="text"
            className="w-60 border-2 p-2 rounded text-l "
             value={find}
             onChange={(e)=>setFind(e.target.value)}
             placeholder="Enter Valid Github UserName"
            />
            <button className="border p-1 border-2 rounded w-25 bg-black text-white" onClick={()=>setFetch(!fetch)}>Check</button>
            
            </div> 
            <div>
                <button className="border p-1 border-2 rounded w-25 bg-black text-white" onClick={()=>settheme(!theme)}>Change</button>
                </div>   
         </div>  

            <br />
            <RepoCard query={find} status={fetch}/>
             
        </div>
    )
}


export default SearchBar