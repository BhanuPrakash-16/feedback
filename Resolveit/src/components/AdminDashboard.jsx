import React, { Component } from "react";
import { getSession } from './api';

class AdminDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      allComplaints: [],
      selectedIdx: null
    };
  }

  componentDidMount() {
    const stored = window.sessionStorage.getItem("complaints_all");
    if (stored) {
      this.setState({ allComplaints: JSON.parse(stored) });
    }
  }

  handleSelectComplaint = (idx) => {
    this.setState({ selectedIdx: idx });
  };

  handleBack = () => {
    this.setState({ selectedIdx: null });
  };

  handleChangeStatus = (status, idx) => {
    const allComplaints = [...this.state.allComplaints];
    const complaint = allComplaints[idx];
    const now = new Date().toLocaleString();
    complaint.status = status;
    if (!complaint.timeline) complaint.timeline = [];
    complaint.timeline.push({
      status,
      date: now,
      comment: `Admin moved complaint to ${status}`
    });
    window.sessionStorage.setItem("complaints_all", JSON.stringify(allComplaints));
    this.setState({ allComplaints });
  };

  handleLogout = () => {
    window.sessionStorage.clear();
    window.location.replace('/');
  };

  render() {
    const { allComplaints, selectedIdx } = this.state;

    if (selectedIdx !== null) {
      const complaint = allComplaints[selectedIdx];
      return (
        <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 mt-20">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={this.handleBack}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
            >&larr; Back to All Complaints</button>
            <button
              onClick={this.handleLogout}
              className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white font-semibold py-2 px-6 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Admin: Complaint Tracker
          </h2>
          <div className="mb-6 p-6 bg-gray-50 rounded-lg shadow-inner text-center">
            <div className="uppercase text-sm text-gray-500">Status</div>
            <div className="text-2xl font-bold">{complaint.status || "Complaint Submitted"}</div>
            <select
              className="mt-3 w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
              value={complaint.status}
              onChange={(e) => this.handleChangeStatus(e.target.value, selectedIdx)}
            >
              <option value="Complaint Submitted">Complaint Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div className="mb-6"><b>Complaint:</b> {complaint.subject}</div>
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-4">Timeline</h3>
            <div className="space-y-4">
              {(complaint.timeline || []).map((e, i) => (
                <div key={i} className="border-l-4 border-pink-500 pl-4 py-2 bg-white rounded-r-lg shadow">
                  <div className="font-medium">{e.status} - {e.comment}</div>
                  <div className="text-xs text-gray-500">{e.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex flex-col items-center bg-gray-100 py-8 mt-20">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Admin: All Complaints
        </h2>
        <div className="w-full max-w-4xl mx-auto">
          <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-blue-100">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Subject</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {allComplaints.map((c, idx) => (
                <tr key={idx} className="hover:bg-blue-50 border-b">
                  <td className="p-3">{c.id || idx + 1}</td>
                  <td className="p-3">{c.subject}</td>
                  <td className="p-3">{c.status}</td>
                  <td className="p-3">
                    <button
                      onClick={() => this.handleSelectComplaint(idx)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex justify-end">
            
          </div>
        </div>
        {/* Footer */}
          <div id="footer" className="w-full h-10 bg-white border-t border-gray-300 flex items-center justify-between px-5 absolute bottom-0">
            <label className="text-xs text-gray-500">copyright @ 2024 All rights reserved</label>
            <div className="flex">
              <img className="w-5 h-5 ml-2 drop-shadow-md" src="facebook.png" alt="Facebook" />
              <img className="w-5 h-5 ml-2 drop-shadow-md" src="linkedin.png" alt="LinkedIn" />
              <img className="w-5 h-5 ml-2 drop-shadow-md" src="twitter.png" alt="Twitter" />
            </div>
          </div>
      </div>
    );
  }
}

export default AdminDashboard;