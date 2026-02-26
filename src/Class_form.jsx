import React, { Component, createRef } from 'react'

export default class Class_form extends Component {

    emailRef = createRef()
    passwordRef = createRef()

    handleSubmit = (e)=>{
        e.preventDefault()
        let email = this.emailRef.current.value
        let password = this.passwordRef.current.value   
        console.log({email,password});
    }

  render() {
    return (
      <div>
        <h1>Login</h1>
        <form action="">
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" placeholder='Email' id='email' ref={this.emailRef}/>
            </div>
            <br />
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" placeholder='password' id='password' ref={this.passwordRef}/>
            </div>
            <div className="form-group">
                <button onClick={this.handleSubmit}>Login</button>
            </div>
        </form>
      </div>
    )
  }
}
