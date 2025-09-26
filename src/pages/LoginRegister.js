import React from "react";

const LoginRegister = () => {
    return (
        <div>
            <h2>Login / Register</h2>
            <form>
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Password" required />
                <button>Login</button>
            </form>
        </div>
    );
};

export default LoginRegister;