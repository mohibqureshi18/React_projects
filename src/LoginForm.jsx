import { useState } from "react";

function LoginSignup() {
    return (
        <div className="wrapper">
            <div className="title">Login Form</div>
            <form action="#">
                <div className="field">
                    <input type="text" placeholder="Email Address" />
                    
                </div>
                <div className="field">
                    <input type="password" placeholder="Password"/> <br />
                    
                </div>
                <div className="pass-link"><a href="#">Forgot password</a></div>
                <div >
                    <input type="submit" value="Login" className="Button-login" />
                </div>
            </form>
        </div>
    );
}

export default LoginSignup