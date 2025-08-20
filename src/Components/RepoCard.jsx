
import axios from "axios";
import React, { useEffect, useState } from "react";


function RepoCard({query,status}){

    const [user,setuser]=useState([])
    const [loading,setloading]=useState(false)


    useEffect(()=>{
        if(query){
            async function CheckUser() {
          try{
            setloading(true)
            setuser([])
              let res=await axios.get(`https://api.github.com/users/${query}/repos`)
            setuser(res.data)
            console.log(user)
            setloading(false)
          }
           catch(err){
            setloading(false)
            alert(err.message)
           }
        }
        CheckUser()
        }
        
    },[status])


    return(
        <>
        <h1 className="text-center text-3xl animate-bounce mt-10 font-mono  border bg-black text-white">Welcome to {query} profile</h1>
        <div className="flex justify-center items-center mt-10">
         
         {loading &&<p>Loading.....</p>}

         <div className="grid grid-cols-2 gap-3">
            {user.map((u)=>(
                <div className="border p-2 gap-3 flex flex-col justify-center items-center text-center bg-gray-600 text-white font-serif hover:shadow-xl border rounded-2xl shadow-cyan-700  h-50">
                    <p ><strong>Repositiory Name:</strong>{u.name}</p>
                    {u.private?
                    <p><strong>Repositiory Path:</strong>Private Folder</p>
                   :<p><strong>Repositiory Path:</strong><a href={u.html_url} target="_blank">Watch Commits</a></p>
                    }
                    <p ><strong>Created At:</strong>{u.created_at}</p>
                    <p ><strong>Used Language:</strong>{u.language}</p>
                </div>
            ))}
         </div>
         
         </div>
         <div className="text-center bg-gray-500 mt-10 mb-2 border rounded">❤@copyrights-Developed by  Shaikh Altamash😎</div>
        </>
    )

}

export default RepoCard