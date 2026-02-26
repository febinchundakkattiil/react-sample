import React, { useState } from 'react'

const Forms = () => {
    let [email , setEmail] = useState("")
    let [password , setPassword] = useState("")

    let handleSubmit =(e)=>{
        e.preventDefault()
        console.log({email,password});
    }
  return (
    <div>
        <div>
            <h2>Login</h2>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter email' value={email}  onChange={(e)=>{setEmail(e.target.value)}}/>
                <input type="password"  placeholder='Enter Password' value={password} onChange={(e)=>{setPassword(e.target.value);}}/>
                <input type="submit" />
            </form>
        </div>
    </div>
  )
}

export default Forms