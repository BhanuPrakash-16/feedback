import React, { Component } from 'react';
import { callApi, setSession } from './api';
import SignUp from './SignUp';

class Login extends Component {
  constructor() {
    super();
    this.signin = this.signin.bind(this);
    this.forgetpassword = this.forgetpassword.bind(this);
    this.handleSigninKeyPress = this.handleSigninKeyPress.bind(this);
    this.showSignin = this.showSignin.bind(this);
    this.showSignup = this.showSignup.bind(this);
    this.usernameRef = React.createRef();
    this.passwordRef = React.createRef();
    this.state = {
      isSignin: true,
    };
  }

  showSignin = () => {
    this.setState({ isSignin: true }, () => {
      // Callback ensures DOM is updated before accessing elements
      const usernameInput = this.usernameRef.current;
      const passwordInput = this.passwordRef.current;
      if (usernameInput) usernameInput.value = "";
      if (passwordInput) passwordInput.value = "";
    });
  };

  showSignup = () => {
    this.setState({ isSignin: false });
  };

  closeSignin = () => {
    // No-op for now
  };

  forgetpassword() {
    let username = document.getElementById("username");
    if (!username) return; // Exit if element not found
    username.style.border = "";
    if (username.value === "" || !/^[^@]+@[^@]+\.[^@]+$/.test(username.value)) {
      username.style.border = "1px solid red";
      username.focus();
      alert("Please enter a valid email address.");
      return;
    }
    let url = "http://localhost:8419/users/forgetpassword/" + username.value;
    callApi("GET", url, "", this.forgetpasswordResponse);
  }

  forgetpasswordResponse(res) {
    let data = res.split('::');
    let responseDiv1 = document.getElementById("responseDiv1");
    if (data[0] === "200") {
      responseDiv1.innerHTML = `<br/><br/><label style='color:green'>${data[1]}</label>`;
    } else {
      responseDiv1.innerHTML = `<br/><br/><label style='color:red'>${data[1]}</label>`;
    }
  }

  signin(event) {
    if (event) event.preventDefault();
    let username = this.usernameRef.current;
    let password = this.passwordRef.current;
    let responseDiv1 = document.getElementById("responseDiv1");
    if (!username || !password) return; // Exit if elements not found
    username.style.border = "";
    password.style.border = "";
    responseDiv1.innerHTML = "";

    if (username.value === "" || !/^[^@]+@[^@]+\.[^@]+$/.test(username.value)) {
      username.style.border = "1px solid red";
      username.focus();
      alert("Please enter a valid email address.");
      return;
    }
    if (password.value === "") {
      password.style.border = "1px solid red";
      password.focus();
      return;
    }

    let data = JSON.stringify({
      email: username.value,
      password: password.value
    });

    callApi("POST", "http://localhost:8419/users/signin", data, (res) => this.signinResponse(res));
  }

  signinResponse(res) {
    if (!res) {
      alert("No response from server.");
      return;
    }
    let responseDiv1 = document.getElementById("responseDiv1");
    let rdata = res.split("::");
    if (rdata[0] === "200") {
      setSession("csrid", rdata[1], 1);
      if (rdata.length > 3) {
        setSession("username", rdata[2], 1);
        window.sessionStorage.setItem("role", rdata[3]);
      } else if (rdata.length > 2 && (rdata[2] === "admin" || rdata[2] === "user")) {
        window.sessionStorage.setItem("role", rdata[2]);
        setSession("username", rdata[1].split("@")[0] || "User", 1);
      } else {
        window.sessionStorage.setItem("role", "user");
        setSession("username", "User", 1);
      }
      if (window.sessionStorage.getItem("role") === "admin") {
        window.location.replace("/admin");
      } else {
        window.location.replace("/dashboard");
      }
    } else {
      responseDiv1.innerHTML = `<br/><br/><label style='color:red'>${rdata[1]}</label>`;
      alert(rdata[1]);
    }
  }

  handleSigninKeyPress = (event) => {
    if (event.key === "Enter") {
      this.signin();
    }
  };

  render() {
    const { isSignin } = this.state;

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 transform transition-all duration-300 hover:shadow-3xl">
          <div className="text-center text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Grievance & Feedback System
          </div>

          {isSignin ? (
            <form id="signin" className="w-full space-y-4" onKeyDown={this.handleSigninKeyPress}>
              <div>
                <label className="block text-sm font-medium text-purple-700">Email</label>
                <input
                  type="text"
                  id="username"
                  ref={this.usernameRef}
                  className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-purple-700">Password</label>
                <input
                  type="password"
                  id="password"
                  ref={this.passwordRef}
                  className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="text-center text-xs text-gray-600">
                Forget <span onClick={this.forgetpassword} className="text-pink-500 cursor-pointer hover:text-purple-700 hover:underline">Password?</span>
              </div>
              <button
                type="button"
                onClick={this.signin}
                className="w-full h-12 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white rounded-lg font-semibold text-lg mt-2 hover:from-yellow-400 hover:via-pink-500 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
              >
                SIGN IN
              </button>
              <div id="responseDiv1" className="text-center text-sm mt-2"></div>
              <div className="text-center text-sm mt-4 text-gray-600">
                Don't have an account? <span onClick={this.showSignup} className="text-pink-500 font-medium cursor-pointer hover:text-purple-700 hover:underline">SIGN UP NOW</span>
              </div>
            </form>
          ) : (
            <SignUp showSignin={this.showSignin} />
          )}
        </div>
      </div>
    );
  }
}

export default Login;