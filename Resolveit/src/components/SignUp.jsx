import React, { Component } from 'react';
import { callApi } from './api';

class SignUp extends Component {
  constructor(props) {
    super(props);
    this.userRegistrtaion = this.userRegistrtaion.bind(this);
    this.handleSignupKeyPress = this.handleSignupKeyPress.bind(this);
    this.getResponse = this.getResponse.bind(this);
  }

  userRegistrtaion(event) {
    if (event) event.preventDefault();
    let fullname = document.getElementById("firstname");
    let email = document.getElementById("email");
    let role = document.getElementById("role");
    let signuppassword = document.getElementById("signuppassword");
    let confirmpassword = document.getElementById("confirmpassword");

    if (!fullname || !email || !role || !signuppassword || !confirmpassword) {
      alert("One or more form fields are not available.");
      return;
    }

    fullname.style.border = "";
    email.style.border = "";
    role.style.border = "";
    signuppassword.style.border = "";
    confirmpassword.style.border = "";

    if (fullname.value === "") {
      fullname.style.border = "1px solid red";
      fullname.focus();
      return;
    }
    if (email.value === "" || !/^[^@]+@[^@]+\.[^@]+$/.test(email.value)) {
      email.style.border = "1px solid red";
      email.focus();
      alert("Please enter a valid email address.");
      return;
    }
    if (role.value === "") {
      role.style.border = "1px solid red";
      role.focus();
      return;
    }
    if (signuppassword.value === "") {
      signuppassword.style.border = "1px solid red";
      signuppassword.focus();
      return;
    }
    if (confirmpassword.value === "") {
      confirmpassword.style.border = "1px solid red";
      confirmpassword.focus();
      return;
    }
    if (signuppassword.value !== confirmpassword.value) {
      signuppassword.style.border = "1px solid red";
      signuppassword.focus();
      alert("Passwords do not match.");
      return;
    }

    var data = JSON.stringify({
      fullname: fullname.value,
      email: email.value,
      role: parseInt(role.value),
      password: signuppassword.value
    });

    callApi("POST", "http://localhost:8419/users/signup", data, this.getResponse);
  }

  getResponse(res) {
    if (!res) {
      alert("No response received from server.");
      return;
    }
    let resp = res.split('::');
    if (resp.length < 2) {
      alert(res);
      return;
    }
    alert(resp[1]);
    if (resp[0] === "200" && this.props && this.props.showSignin) {
      this.props.showSignin();
    }
  }

  handleSignupKeyPress(event) {
    if (event.key === "Enter") {
      this.userRegistrtaion();
    }
  }

  render() {
    return (
      <form id="signup"  onKeyDown={this.handleSignupKeyPress}>
        <div className="text-center text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Create Your Account
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-purple-700">Full Name</label>
            <input
              type="text"
              id="firstname"
              className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-purple-700">Email</label>
            <input
              type="text"
              id="email"
              className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-purple-700">Select Role</label>
            <select
              id="role"
              className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all appearance-none"
            >
              <option value="">Select Role</option>
              <option value="1">Admin</option>
              <option value="2">User</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-purple-700">Password</label>
            <input
              type="password"
              id="signuppassword"
              className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-purple-700">Confirm Password</label>
            <input
              type="password"
              id="confirmpassword"
              className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 text-base mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={this.userRegistrtaion}
          className="w-full h-12 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white rounded-lg font-semibold text-lg mt-6 hover:from-yellow-400 hover:via-pink-500 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
        >
          Register
        </button>
        <div className="text-center text-sm mt-4 text-gray-600">
          Already have an account? <span onClick={() => this.props && this.props.showSignin && this.props.showSignin()} className="text-pink-500 font-medium cursor-pointer hover:text-purple-700 hover:underline">Sign In</span>
        </div>
      </form>
    );
  }
}

export default SignUp;