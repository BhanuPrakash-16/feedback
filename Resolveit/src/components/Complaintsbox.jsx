import React, { Component } from "react";
import {
  FaHome,
  FaPlusSquare,
  FaRegFileAlt,
  FaUser,
  FaCheckCircle,
  FaRegClock,
  FaSearch
} from "react-icons/fa";
import { getSession } from "./api";
import Navbar from "./Navbar"; // ✅ Added Navbar import

// ------------------------
// Complaint Stepper
// ------------------------
function ComplaintStepper({ timeline }) {
  const STEPS = [
    { icon: <FaRegClock />, label: "Complaint Submitted", status: "Complaint Submitted" },
    { icon: <FaSearch />, label: "Under Review", status: "Under Review" },
    { icon: <FaCheckCircle />, label: "Resolved", status: "Resolved" },
  ];

  function getStepData(status) {
    return timeline.find(step => step.status === status);
  }

  return (
    <div className="mb-8">
      {STEPS.map((step, idx) => {
        const data = getStepData(step.status);
        return (
          <div className="flex items-start relative mb-6" key={step.status}>
            <div className="mt-1 z-10">
              <span
                className={`h-7 w-7 flex items-center justify-center rounded-full
                ${step.status === "Resolved"
                    ? "bg-green-100 text-green-600"
                    : step.status === "Under Review"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-700"
                  }`}
              >
                {step.icon}
              </span>
            </div>

            {/* Vertical line */}
            {idx < STEPS.length - 1 && (
              <div className="absolute left-3 top-8 w-0.5 h-8 bg-gray-300 z-0"></div>
            )}

            <div className="ml-6">
              <div className="font-semibold">{step.label}</div>
              <div className="text-xs text-gray-500">{data ? data.date : ""}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ------------------------
// Complaint Detail View
// ------------------------
function ComplaintDetail({ complaint, onBack }) {
  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-6 mt-8">
      <button
        onClick={onBack}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
      >
        &larr; Back to My Complaints
      </button>
      <div className="mb-4">
        <span className="text-lg font-bold">Complaint Status</span>
      </div>
      <div className="mb-4 p-6 bg-gray-100 rounded-lg shadow text-center">
        <div className="uppercase text-sm text-gray-500">Status</div>
        <div className="text-2xl font-bold">{complaint.status || "Complaint Submitted"}</div>
      </div>
      <div className="mb-4 font-medium text-blue-600 text-sm">
        Complaint ID: #{complaint.id || "Not Set"}
      </div>
      <ComplaintStepper timeline={complaint.timeline || []} />
      <h3 className="font-bold mb-1">Updates</h3>
      <div>
        {(complaint.timeline || []).slice().reverse().map((ev, i) => (
          <div className="mb-6" key={i}>
            <div className="font-semibold">{ev.comment || ev.status}</div>
            <div className="text-xs text-gray-500">{ev.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ------------------------
// Complaintsbox Component
// ------------------------
class Complaintsbox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      complaintsList: [],
      selectedIdx: null,
    };
  }

  componentDidMount() {
    const crs = getSession("csrid");
    if (!crs) return;
    const complaintsKey = `complaints_${crs}`;
    const stored = window.sessionStorage.getItem(complaintsKey);
    if (stored) {
      this.setState({ complaintsList: JSON.parse(stored) });
    }
  }

  handleBack = () => {
    this.setState({ selectedIdx: null });
  };

  handleComplaintClick(idx) {
    this.setState({ selectedIdx: idx });
  }

  render() {
    const { complaintsList, selectedIdx } = this.state;

    if (selectedIdx !== null) {
      return (
        <>
          <Navbar /> {/* ✅ Added Top Navbar */}
          <ComplaintDetail
            complaint={complaintsList[selectedIdx]}
            onBack={this.handleBack}
          />
        </>
      );
    }

    return (
      <>
        <Navbar /> {/* ✅ Added Top Navbar */}
        <div className="min-h-screen flex justify-center items-center p-2 md:p-8 bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-50 relative">
          <div className="w-full max-w-[700px] bg-white rounded-2xl shadow-lg flex flex-col p-6 md:p-8 min-h-[480px] max-h-[90vh]">
            <h2 className="text-center text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              My Complaints
            </h2>

            {/* Complaint List */}
            <div className="flex-1 overflow-y-auto pr-2 md:pr-4 max-h-[calc(90vh-230px)]">
              {complaintsList.length === 0 ? (
                <div className="text-center text-gray-500 mt-16 italic text-sm md:text-base">
                  No complaints found.
                </div>
              ) : (
                complaintsList.map((complaint, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => this.handleComplaintClick(idx)}
                  >
                    <div className="mb-2 text-sm text-gray-800">
                      <strong className="font-semibold text-blue-500">Subject:</strong>{" "}
                      {complaint.subject}
                    </div>
                    <div className="mb-2 text-sm text-gray-800">
                      <strong className="font-semibold text-blue-500">Status:</strong>{" "}
                      {complaint.status || "Complaint Submitted"}
                    </div>
                    <div className="mb-2 text-sm text-gray-800">
                      <strong className="font-semibold text-blue-500">Submission Type:</strong>{" "}
                      {complaint.submissionType}
                    </div>
                    <div className="mb-2 text-sm text-gray-800">
                      <strong className="font-semibold text-blue-500">Description:</strong>{" "}
                      {complaint.description}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 🌈 Bottom Navigation */}
          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-lg shadow-lg border border-gray-200 flex justify-between items-center rounded-full px-4 py-2 w-[90%] max-w-md transition-all duration-300 hover:shadow-xl z-50">
            <a
              href="/dashboard"
              className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-all group"
            >
              <FaHome className="text-lg md:text-xl mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold">Dashboard</span>
            </a>

            <a
              href="/complaints"
              className="flex flex-col items-center text-gray-600 hover:text-yellow-500 transition-all group"
            >
              <FaPlusSquare className="text-lg md:text-xl mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-center">Submit</span>
            </a>

            <a
              href="/mycomplaints"
              className="flex flex-col items-center text-blue-600 transition-all group"
            >
              <div className="relative">
                <FaRegFileAlt className="text-lg md:text-xl mb-1 group-hover:scale-110 transition-transform" />
                <span className="absolute -top-1 -right-2 h-2 w-2 bg-blue-400 rounded-full animate-pulse"></span>
              </div>
              <span className="text-[11px] font-semibold text-center">My Complaints</span>
            </a>

            <a
              href="/profile"
              className="flex flex-col items-center text-gray-600 hover:text-pink-600 transition-all group"
            >
              <FaUser className="text-lg md:text-xl mb-1 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-semibold text-center">Profile</span>
            </a>
          </div>
        </div>
      </>
    );
  }
}

export default Complaintsbox;
