import React from 'react';
import { FaHome, FaPlusSquare, FaRegFileAlt, FaUser } from 'react-icons/fa';
import { getSession } from './api';
import Navbar from './Navbar';

const Dashboard = () => {
  const role = getSession("role"); // Check user role
  const isAdmin = role === "admin";

  const goToDashboard = () => window.location.replace("/dashboard");
  const goToComplaints = () => window.location.replace("/complaints");
  const goToMyComplaints = () => window.location.replace("/mycomplaints");
  const goToProfile = () => window.location.replace("/profile");

  const actions = [
    {
      title: "Dashboard",
      icon: <FaHome />,
      onClick: goToDashboard,
      bg: "from-purple-400 via-pink-500 to-yellow-400",
    },
    {
      title: "Submit Complaint",
      icon: <FaPlusSquare />,
      onClick: goToComplaints,
      bg: "from-yellow-400 via-pink-500 to-purple-600",
    },
    {
      title: "My Complaints",
      icon: <FaRegFileAlt />,
      onClick: goToMyComplaints,
      bg: "from-green-400 via-blue-500 to-purple-600",
    },
    {
      title: "Profile",
      icon: <FaUser />,
      onClick: goToProfile,
      bg: "from-pink-400 via-red-500 to-yellow-500",
    },
  ];

  return (
    <>
      <Navbar /> {/* Top Navbar */}
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-50 flex flex-col items-center py-24 px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-10">
          {isAdmin ? "Admin Dashboard" : "User Dashboard"}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl">
          {actions.map((action, idx) => (
            <div
              key={idx}
              onClick={action.onClick}
              className={`cursor-pointer flex flex-col items-center justify-center p-6 rounded-3xl shadow-lg transform hover:scale-105 transition-transform bg-gradient-to-tr ${action.bg} text-white`}
            >
              <div className="text-4xl mb-4">{action.icon}</div>
              <h2 className="text-lg md:text-xl font-semibold">{action.title}</h2>
            </div>
          ))}
        </div>

        <nav className="fixed bottom-0 left-0 w-full bg-white shadow-t py-2 px-4 flex justify-around items-center md:hidden">
          <a href="/dashboard" className="flex flex-col items-center text-purple-700 hover:text-pink-500">
            <FaHome className="text-2xl" />
            <span className="text-xs">Dashboard</span>
          </a>
          <a href="/complaints" className="flex flex-col items-center text-purple-700 hover:text-pink-500">
            <FaPlusSquare className="text-2xl" />
            <span className="text-xs">Submit</span>
          </a>
          <a href="/mycomplaints" className="flex flex-col items-center text-purple-700 hover:text-pink-500">
            <FaRegFileAlt className="text-2xl" />
            <span className="text-xs">My Complaints</span>
          </a>
          <a href="/profile" className="flex flex-col items-center text-purple-700 hover:text-pink-500">
            <FaUser className="text-2xl" />
            <span className="text-xs">Profile</span>
          </a>
        </nav>
      </div>
    </>
  );
};

export default Dashboard;
