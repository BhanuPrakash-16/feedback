// import React, { Component } from 'react';
// import { callApi, setSession } from './api';

// class App extends Component {
//   constructor() {
//     super();
//     this.userRegistrtaion = this.userRegistrtaion.bind(this);
//     this.forgetpassword = this.forgetpassword.bind(this);
//     this.signin = this.signin.bind(this);
//     this.closeSignin = this.closeSignin.bind(this);
//     this.showSignin = this.showSignin.bind(this);
//     this.showSignup = this.showSignup.bind(this);
//   }

//   showSignin() {
//     let popup = document.getElementById("popup");
//     popup.style.display = "block";
//     let signin = document.getElementById("signin");
//     let signup = document.getElementById("signup");
//     let popupheader = document.getElementById("popupHeader");
//     popupheader.innerHTML = "LogIn";
//     signin.style.display = "block";
//     signup.style.display = "none";
//     document.getElementById("username").value = "";
//     document.getElementById("password").value = "";
//   }

//   showSignup() {
//     let popup = document.getElementById("popup");
//     popup.style.display = "block";
//     let signin = document.getElementById("signin");
//     let signup = document.getElementById("signup");
//     let popupheader = document.getElementById("popupHeader");
//     popupheader.innerHTML = "Create new Account";
//     signin.style.display = "none";
//     signup.style.display = "block";
//     let fullname = document.getElementById("firstname");
//     let email = document.getElementById("email");
//     let role = document.getElementById("role");
//     let signuppassword = document.getElementById("signuppassword");
//     let confirmpassword = document.getElementById("confirmpassword");
//     fullname.style.border = "";
//     email.style.border = "";
//     role.style.border = "";
//     signuppassword.style.border = "";
//     confirmpassword.style.border = "";
//   }

//   closeSignin(event) {
//     if (event.target.id === "popup") {
//       let popup = document.getElementById("popup");
//       popup.style.display = "none";
//     }
//   }

//   userRegistrtaion(event) {
//     if (event) event.preventDefault();
//     let fullname = document.getElementById("firstname");
//     let email = document.getElementById("email");
//     let role = document.getElementById("role");
//     let signuppassword = document.getElementById("signuppassword");
//     let confirmpassword = document.getElementById("confirmpassword");
//     fullname.style.border = "";
//     email.style.border = "";
//     role.style.border = "";
//     signuppassword.style.border = "";
//     confirmpassword.style.border = "";

//     if (fullname.value === "") {
//       fullname.style.border = "1px solid red";
//       fullname.focus();
//       return;
//     }
//     if (email.value === "" || !/^[^@]+@[^@]+\.[^@]+$/.test(email.value)) {
//       email.style.border = "1px solid red";
//       email.focus();
//       alert("Please enter a valid email address.");
//       return;
//     }
//     if (role.value === "") {
//       role.style.border = "1px solid red";
//       role.focus();
//       return;
//     }
//     if (signuppassword.value === "") {
//       signuppassword.style.border = "1px solid red";
//       signuppassword.focus();
//       return;
//     }
//     if (confirmpassword.value === "") {
//       confirmpassword.style.border = "1px solid red";
//       confirmpassword.focus();
//       return;
//     }
//     if (signuppassword.value !== confirmpassword.value) {
//       signuppassword.style.border = "1px solid red";
//       signuppassword.focus();
//       alert("Passwords do not match.");
//       return;
//     }

//     // role now sent as integer!
//     var data = JSON.stringify({
//       fullname: fullname.value,
//       email: email.value,
//       role: parseInt(role.value),
//       password: signuppassword.value
//     });

//     callApi("POST", "http://localhost:8419/users/signup", data, this.getResponse);
//   }

//   getResponse(res) {
//     if (!res) {
//       alert("No response received from server.");
//       return;
//     }
//     let resp = res.split('::');
//     if (resp.length < 2) {
//       alert(res);
//       return;
//     }
//     alert(resp[1]);
//     if (resp[0] === "200") {
//       let signin = document.getElementById("signin");
//       let signup = document.getElementById("signup");
//       signin.style.display = "block";
//       signup.style.display = "none";
//     }
//   }

//   forgetpassword() {
//     let username = document.getElementById("username");
//     username.style.border = "";
//     if (username.value === "" || !/^[^@]+@[^@]+\.[^@]+$/.test(username.value)) {
//       username.style.border = "1px solid red";
//       username.focus();
//       alert("Please enter a valid email address.");
//       return;
//     }
//     let url = "http://localhost:8419/users/forgetpassword/" + username.value;
//     callApi("GET", url, "", this.forgetpasswordResponse);
//   }

//   forgetpasswordResponse(res) {
//     let data = res.split('::');
//     let responseDiv1 = document.getElementById("responseDiv1");
//     if (data[0] === "200") {
//       responseDiv1.innerHTML = `<br/><br/><label style='color:green'>${data[1]}</label>`;
//     } else {
//       responseDiv1.innerHTML = `<br/><br/><label style='color:red'>${data[1]}</label>`;
//     }
//   }

//   signin(event) {
//     if (event) event.preventDefault();
//     let username = document.getElementById("username");
//     let password = document.getElementById("password");
//     let responseDiv1 = document.getElementById("responseDiv1");
//     username.style.border = "";
//     password.style.border = "";
//     responseDiv1.innerHTML = "";

//     if (username.value === "" || !/^[^@]+@[^@]+\.[^@]+$/.test(username.value)) {
//       username.style.border = "1px solid red";
//       username.focus();
//       alert("Please enter a valid email address.");
//       return;
//     }
//     if (password.value === "") {
//       password.style.border = "1px solid red";
//       password.focus();
//       return;
//     }

//     let data = JSON.stringify({
//       email: username.value,
//       password: password.value
//     });

//     callApi("POST", "http://localhost:8419/users/signin", data, (res) => this.signinResponse(res));
//   }

//   signinResponse(res) {
//     if (!res) {
//       alert("No response from server.");
//       return;
//     }
//     let responseDiv1 = document.getElementById("responseDiv1");
//     let rdata = res.split("::");
//     if (rdata[0] === "200") {
//       setSession("csrid", rdata[1], 1);
//       if (rdata.length > 2 && (rdata[2] === "admin" || rdata[2] === "user")) {
//         window.sessionStorage.setItem("role", rdata[2]);
//       } else {
//         window.sessionStorage.setItem("role", "user");
//       }
//       if (window.sessionStorage.getItem("role") === "admin") {
//         window.location.replace("/admin");
//       } else {
//         window.location.replace("/dashboard");
//       }
//     } else {
//       responseDiv1.innerHTML = `<br/><br/><label style='color:red'>${rdata[1]}</label>`;
//       alert(rdata[1]);
//     }
//   }

//   handleSigninKeyPress = (event) => {
//     if (event.key === "Enter") {
//       this.signin();
//     }
//   };

//   handleSignupKeyPress = (event) => {
//     if (event.key === "Enter") {
//       this.userRegistrtaion();
//     }
//   };

//   render() {
//     return (
//       <div id="container" className="w-full h-full m-0 p-0 font-inter bg-gray-100 text-gray-800 overflow-hidden">
//         {/* Popup modal for Sign In/Sign Up */}
//         <div id="popup" onClick={this.closeSignin} className="fixed inset-0 bg-black bg-opacity-65 z-[999] hidden">
//           <div id="popupWindow" className="w-[380px] bg-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-xl shadow-xl py-8 px-6 flex flex-col justify-center items-center">
//             <div id="popupHeader" className="hidden"></div>

//             <form id="signin" className="w-full" onKeyDown={this.handleSigninKeyPress}>
//               <div className="text-center text-2xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
//                 Grievance & Feedback Management System
//               </div>
//               <label className="block mb-1 text-base font-semibold text-purple-700">Email</label>
//               <input type="text" id="username" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500" />
//               <label className="block mb-1 text-base font-semibold text-purple-700">Password</label>
//               <input type="password" id="password" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500" />
//               <div className="text-center text-xs my-2">
//                 Forget <label onClick={this.forgetpassword} className="text-pink-500 cursor-pointer hover:text-purple-700 hover:underline">Password?</label>
//               </div>
//               <button type="button" onClick={this.signin} className="w-full h-11 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white rounded-md font-bold text-base my-2 hover:from-yellow-400 hover:via-pink-500 hover:to-purple-700 transition-colors">SIGN IN</button>
//               <div id="responseDiv1" className="text-center text-sm mt-2"></div>
//               <div className="text-center text-base mt-4 mb-1 text-gray-800">
//                 Don't have an Account? <label onClick={this.showSignup} className="text-pink-500 font-semibold cursor-pointer hover:text-purple-700 hover:underline">SIGN UP NOW</label>
//               </div>
//             </form>

//             <form id="signup" className="w-full hidden" onKeyDown={this.handleSignupKeyPress}>
//               <div className="text-center text-2xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
//                 Grievance & Feedback Management System
//               </div>
//               <label className="block mb-1 text-base font-semibold text-purple-700">FullName:</label>
//               <input type="text" id="firstname" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500" />
//               <label className="block mb-1 text-base font-semibold text-purple-700">Email:</label>
//               <input type="text" id="email" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500" />
//               <label className="block mb-1 text-base font-semibold text-purple-700">Select Role</label>
//               <select id="role" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500">
//                 <option value=""></option>
//                 <option value="1">Admin</option>
//                 <option value="2">User</option>
//               </select>
//               <label className="block mb-1 text-base font-semibold text-purple-700">Password:</label>
//               <input type="password" id="signuppassword" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500" />
//               <label className="block mb-1 text-base font-semibold text-purple-700">Confirm Password</label>
//               <input type="password" id="confirmpassword" className="w-full h-11 border border-gray-300 rounded-md bg-gray-50 px-3 text-base mb-3 focus:outline-none focus:border-pink-500" />
//               <button type="button" onClick={this.userRegistrtaion} className="w-full h-11 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white rounded-md font-bold text-base my-2 hover:from-yellow-400 hover:via-pink-500 hover:to-purple-700 transition-colors">Register</button>
//               <div className="text-center text-base mt-4 mb-1 text-gray-800">
//                 Already have an account? <span onClick={this.showSignin} className="text-pink-500 font-semibold cursor-pointer hover:text-purple-700 hover:underline">signIn</span>
//               </div>
//             </form>
//           </div>
//         </div>
//         {/* Header */}
//         <div id="header" className="w-full h-[60px] bg-white border-b-2 border-pink-500 flex items-center justify-between px-5">
//           <div className="text-xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
//             Grievance & Feedback Management System
//           </div>
//           <div className="flex items-center">
//             <label onClick={this.showSignin} className="text-pink-500 text-sm font-semibold cursor-pointer hover:text-purple-700 hover:underline mr-2">signIn</label>
//             <img className="w-6 h-6 cursor-pointer" src="user.png" alt="Sign In" onClick={this.showSignin} />
//           </div>
//         </div>
//         {/* Main centered info */}
//         <div className="w-full h-[calc(100vh-100px)] flex flex-col items-center justify-center text-center bg-gray-100 px-5">
//           <div>
//             <div className="text-xl sm:text-2xl font-semibold text-gray-800">
//               Welcome to Grievance Portal
//             </div>
//             <div className="text-2xl sm:text-3xl font-bold text-pink-500 mt-2">
//               Login/Signup
//             </div>
//           </div>
//         </div>
//         {/* Footer */}
//         <div id="footer" className="w-full h-10 bg-white border-t border-gray-300 flex items-center justify-between px-5 absolute bottom-0">
//           <label className="text-xs text-gray-500">copyright @ 2024 All rights reserved</label>
//           <div className="flex">
//             <img className="w-5 h-5 ml-2 drop-shadow-md" src="facebook.png" alt="Facebook" />
//             <img className="w-5 h-5 ml-2 drop-shadow-md" src="linkedin.png" alt="LinkedIn" />
//             <img className="w-5 h-5 ml-2 drop-shadow-md" src="twitter.png" alt="Twitter" />
//           </div>
//         </div>
//       </div>
//     );
//   }
// }

// export default App;


// import React, { Component } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Login from './components/Login';
// import SignUp from './components/SignUp';
// import User from './components/User';
// import AdminDashboard from './components/AdminDashboard';
// import Dashboard from './components/Dashboard';
// import Complaints from './components/Complaints';
// import Complaintsbox from './components/Complaintsbox';
// import './index.css';

// class App extends Component {
//   constructor() {
//     super();
//     this.showSignin = this.showSignin.bind(this);
//     this.showSignup = this.showSignup.bind(this);
//     this.closeSignin = this.closeSignin.bind(this);
//   }

//   showSignin() {
//     let popup = document.getElementById("popup");
//     popup.style.display = "block";
//     let signin = document.getElementById("signin");
//     let signup = document.getElementById("signup");
//     let popupheader = document.getElementById("popupHeader");
//     popupheader.innerHTML = "LogIn";
//     signin.style.display = "block";
//     signup.style.display = "none";
//     document.getElementById("username").value = "";
//     document.getElementById("password").value = "";
//   }

//   showSignup() {
//     let popup = document.getElementById("popup");
//     popup.style.display = "block";
//     let signin = document.getElementById("signin");
//     let signup = document.getElementById("signup");
//     let popupheader = document.getElementById("popupHeader");
//     popupheader.innerHTML = "Create new Account";
//     signin.style.display = "none";
//     signup.style.display = "block";
//     let fullname = document.getElementById("firstname");
//     let email = document.getElementById("email");
//     let role = document.getElementById("role");
//     let signuppassword = document.getElementById("signuppassword");
//     let confirmpassword = document.getElementById("confirmpassword");
//     fullname.style.border = "";
//     email.style.border = "";
//     role.style.border = "";
//     signuppassword.style.border = "";
//     confirmpassword.style.border = "";
//   }

//   closeSignin(event) {
//     if (event.target.id === "popup") {
//       let popup = document.getElementById("popup");
//       popup.style.display = "none";
//     }
//   }

//   render() {
//     return (
//       <BrowserRouter>
//         <div id="container" className="w-full h-full m-0 p-0 font-inter bg-gray-100 text-gray-800 overflow-hidden">
//           {/* Navbar */}
//           <Navbar />

//           {/* Popup modal for Sign In/Sign Up */}
//           <div id="popup" onClick={this.closeSignin} className="fixed inset-0 bg-black bg-opacity-65 z-[999] hidden">
//             <div id="popupWindow" className="w-[380px] bg-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-xl shadow-xl py-8 px-6 flex flex-col justify-center items-center">
//               <div id="popupHeader" className="hidden"></div>
//               <Login showSignup={this.showSignup} />
//               <SignUp showSignin={this.showSignin} />
//             </div>
//           </div>

//           {/* Routes */}
//           <Routes>
//             <Route path="/" element={
//               <div className="w-full h-[calc(100vh-100px)] flex flex-col items-center justify-center text-center bg-gray-100 px-5">
//                 <div>
//                   <div className="text-xl sm:text-2xl font-semibold text-gray-800">
//                     Welcome to Grievance Portal
//                   </div>
//                   <div className="text-2xl sm:text-3xl font-bold text-pink-500 mt-2">
//                     Login/Signup
//                   </div>
//                 </div>
//               </div>
//             } />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/admin" element={<AdminDashboard />} />
//             <Route path="/Complaints" element={<Complaints />} />
//             <Route path="/mycomplaints" element={<Complaintsbox />} />
//           </Routes>

//           {/* Footer */}
//           <div id="footer" className="w-full h-10 bg-white border-t border-gray-300 flex items-center justify-between px-5 absolute bottom-0">
//             <label className="text-xs text-gray-500">copyright @ 2024 All rights reserved</label>
//             <div className="flex">
//               <img className="w-5 h-5 ml-2 drop-shadow-md" src="facebook.png" alt="Facebook" />
//               <img className="w-5 h-5 ml-2 drop-shadow-md" src="linkedin.png" alt="LinkedIn" />
//               <img className="w-5 h-5 ml-2 drop-shadow-md" src="twitter.png" alt="Twitter" />
//             </div>
//           </div>
//         </div>
//       </BrowserRouter>
//     );
//   }
// }

// export default App;


import React, { Component } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import Dashboard from './components/Dashboard';
import Complaints from './components/Complaints';
import Complaintsbox from './components/Complaintsbox';
import './index.css';
import Profile from './components/Profile';

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <div id="container" className="w-full h-full m-0 p-0 font-inter bg-gray-100 text-gray-800 overflow-hidden">
          {/* Navbar */}
          

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/Complaints" element={<Complaints />} />
            <Route path="/mycomplaints" element={<Complaintsbox />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>

          
        </div>
      </BrowserRouter>
    );
  }
}

export default App;



// import React, { Component } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Login from './components/Login';
// import './index.css';

// class App extends Component {
//   render() {
//     return (
//       <BrowserRouter>
//         <div id="container" className="w-full h-full m-0 p-0 font-inter bg-gray-100 text-gray-800 overflow-hidden">
//           {/* Routes */}
//           <Routes>
//             <Route path="/" element={<Login />} />
//           </Routes>

//           {/* Footer */}
//           <div id="footer" className="w-full h-10 bg-white border-t border-gray-300 flex items-center justify-between px-5 absolute bottom-0">
//             <label className="text-xs text-gray-500">copyright @ 2024 All rights reserved</label>
//             <div className="flex">
//               <img className="w-5 h-5 ml-2 drop-shadow-md" src="facebook.png" alt="Facebook" />
//               <img className="w-5 h-5 ml-2 drop-shadow-md" src="linkedin.png" alt="LinkedIn" />
//               <img className="w-5 h-5 ml-2 drop-shadow-md" src="twitter.png" alt="Twitter" />
//             </div>
//           </div>
//         </div>
//       </BrowserRouter>
//     );
//   }
// }

// export default App;