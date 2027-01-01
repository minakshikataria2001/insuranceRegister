import "./login.css";
import {Link} from "react-router";
export default function login(){
    return(
        <main className="login">
            <div className="login-box">
                <h1>Insurance Register</h1>
                <p className="tagline">Manage all your insurances</p>
            

            <form action="">
                <label htmlFor="phone">Phone Number </label>
                <input 
                id="phone"
                name="phone"
                type="tel"
                maxLength={10}
                placeholder="10 digit number"
                />

                <label htmlFor="pin" >PIN</label>
                <input
                id="pin"
                name="pin"
                type="password"
                inputMode="numeric"
                maxLength={4}
                placeholder="4 digit pin"              
                
                
                />
            
            <button type="submit">Login</button>

            </form>

            <Link to="/register">create new account</Link>

        </div>
        </main>
    );
}