import React, { Component, createRef } from "react";
import { getSession, callApi } from "./api";
import Navbar from "./Navbar";
import {
  FaHome,
  FaPlusSquare,
  FaRegFileAlt,
  FaUser,
  FaCamera,
} from "react-icons/fa";

class Profile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fullname: "",
      email: "",
      phone: "",
      department: "",
      profilePic: "",
    };
    this.fileInputRef = createRef();
  }

  componentDidMount() {
    const csrid = getSession("csrid");
    if (!csrid) return window.location.replace("/");

    // Simulate API call for user info
    callApi(
      "POST",
      "http://localhost:8419/users/getprofile",
      JSON.stringify({ csrid }),
      (response) => {
        this.setState({
          fullname: response.fullname || "John Doe",
          email: response.email || "johndoe@example.com",
          phone: response.phone || "9876543210",
          department: response.department || "Computer Science",
          profilePic: response.profilePic || "",
        });
      }
    );
  }

  handleChange = (e) => this.setState({ [e.target.name]: e.target.value });

  handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => this.setState({ profilePic: reader.result });
      reader.readAsDataURL(file);
    }
  };

  saveProfile = () => {
    const { fullname, email, phone, department, profilePic } = this.state;
    const csrid = getSession("csrid");
    if (!csrid) return;

    const updatedProfile = { fullname, email, phone, department, profilePic };
    window.sessionStorage.setItem(`profile_${csrid}`, JSON.stringify(updatedProfile));
    alert("Profile updated successfully!");
  };

  render() {
    const { fullname, email, phone, department, profilePic } = this.state;

    return (
      <>
        <Navbar />

        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 pt-24 px-4 md:px-6 flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg max-w-xl w-full p-6 md:p-8 flex flex-col mb-20 md:mb-10">
            {/* Profile Picture */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-pink-400 shadow-md">
                {profilePic ? (
                  <img
                    src={profilePic}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaUser className="w-full h-full text-purple-400 p-6" />
                )}
                <button
                  onClick={() => this.fileInputRef.current.click()}
                  className="absolute bottom-0 right-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white p-2 rounded-full shadow-md hover:scale-105 transition-transform"
                >
                  <FaCamera />
                </button>
                <input
                  type="file"
                  ref={this.fileInputRef}
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={this.handleFileSelect}
                />
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold mt-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                {fullname}
              </h2>
            </div>

            {/* Profile Details */}
            <div className="space-y-4">
              <div>
                <label className="text-purple-700 font-semibold">Full Name</label>
                <input
                  type="text"
                  name="fullname"
                  value={fullname}
                  onChange={this.handleChange}
                  className="w-full p-3 rounded-xl border border-purple-300 bg-white/80 text-purple-700 font-medium placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="text-purple-700 font-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={this.handleChange}
                  className="w-full p-3 rounded-xl border border-purple-300 bg-white/80 text-purple-700 font-medium placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="text-purple-700 font-semibold">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={phone}
                  onChange={this.handleChange}
                  className="w-full p-3 rounded-xl border border-purple-300 bg-white/80 text-purple-700 font-medium placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="text-purple-700 font-semibold">Department</label>
                <input
                  type="text"
                  name="department"
                  value={department}
                  onChange={this.handleChange}
                  className="w-full p-3 rounded-xl border border-purple-300 bg-white/80 text-purple-700 font-medium placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            <button
              onClick={this.saveProfile}
              className="w-full mt-6 py-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-2xl font-bold shadow-md hover:scale-105 transition-transform"
            >
              Save Changes
            </button>
          </div>

          {/* Bottom Mobile Nav */}
          <nav className="fixed bottom-0 left-0 w-full bg-white shadow-t py-2 px-4 flex justify-around md:hidden rounded-t-2xl border-t border-gray-200">
            <a
              href="/dashboard"
              className="flex flex-col items-center text-purple-700 hover:text-pink-500"
            >
              <FaHome className="text-2xl" />
              <span className="text-xs">Dashboard</span>
            </a>
            <a
              href="/submit-complaint"
              className="flex flex-col items-center text-purple-700 hover:text-pink-500"
            >
              <FaPlusSquare className="text-2xl" />
              <span className="text-xs">Submit</span>
            </a>
            <a
              href="/mycomplaints"
              className="flex flex-col items-center text-purple-700 hover:text-pink-500"
            >
              <FaRegFileAlt className="text-2xl" />
              <span className="text-xs">My Complaints</span>
            </a>
            <a
              href="/profile"
              className="flex flex-col items-center text-pink-500 font-bold"
            >
              <FaUser className="text-2xl" />
              <span className="text-xs">Profile</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-1 animate-pulse" />
            </a>
          </nav>
        </div>
      </>
    );
  }
}

export default Profile;
