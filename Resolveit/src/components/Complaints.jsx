import React, { Component, createRef } from 'react';
import { callApi, getSession } from './api';
import Navbar from './Navbar';
import {
  FaRegImage,
  FaRegFileVideo,
  FaRegTrashAlt,
  FaPlusSquare,
  FaRegFileAlt,
  FaUser,
  FaRegFilePdf,
  FaHome
} from 'react-icons/fa';

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const allowedTypes = [
  'image/jpeg', 'image/png',
  'application/pdf',
  'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/rtf', 'application/vnd.oasis.opendocument.text',
  'video/mp4', 'video/x-msvideo', 'video/quicktime', 'video/x-matroska', 'video/x-ms-wmv'
];

class Complaints extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      submissionType: 'Public',
      subject: '',
      description: '',
      uploadedFilesInfo: [],
      fileError: ''
    };
    this.fileInputRef = createRef();
  }

  componentDidMount() {
    const crs = getSession('csrid');
    if (!crs) return window.location.replace('/');
    callApi('POST', 'http://localhost:8419/users/getfullname', JSON.stringify({ csrid: crs }), (response) => {
      this.setState({ username: response });
    });
  }

  setSubmissionType = (type) => this.setState({ submissionType: type });

  handleChange = (e) => this.setState({ [e.target.name]: e.target.value });

  onFileSelected = (e) => {
    const files = Array.from(e.target.files);
    const currFilesInfo = [...this.state.uploadedFilesInfo];
    const MAX_FILES = 2;
    let errorMsg = '';

    if (currFilesInfo.length + files.length > MAX_FILES) {
      this.setState({ fileError: `Maximum ${MAX_FILES} files allowed.` });
      e.target.value = '';
      return;
    }

    files.forEach((file) => {
      if (!allowedTypes.includes(file.type)) errorMsg = `Unsupported file type: ${file.name}`;
      else if (file.size > MAX_FILE_SIZE) errorMsg = `File too large (max 50MB): ${file.name}`;
      else {
        const reader = new FileReader();
        reader.onloadend = () => {
          currFilesInfo.push({ name: file.name, type: file.type, base64: reader.result });
          this.setState({ uploadedFilesInfo: currFilesInfo, fileError: '' });
        };
        reader.readAsDataURL(file);
      }
    });

    if (errorMsg) this.setState({ fileError: errorMsg });
    e.target.value = '';
  };

  handleDeleteMedia = (index) => {
    const files = [...this.state.uploadedFilesInfo];
    files.splice(index, 1);
    this.setState({ uploadedFilesInfo: files });
  };

  submitComplaint = () => {
    const crs = getSession('csrid');
    if (!crs) return;
    const complaintsKey = `complaints_${crs}`;
    const newComplaint = {
      id: Date.now(),
      submissionType: this.state.submissionType,
      subject: this.state.subject,
      description: this.state.description,
      attachments: this.state.uploadedFilesInfo,
      status: 'Complaint Submitted',
      timeline: [
        {
          status: 'Complaint Submitted',
          date: new Date().toLocaleString(),
          comment: 'Submitted by user.'
        }
      ]
    };

    const stored = window.sessionStorage.getItem(complaintsKey);
    const complaints = stored ? JSON.parse(stored) : [];
    complaints.push(newComplaint);
    window.sessionStorage.setItem(complaintsKey, JSON.stringify(complaints));

    const allStored = window.sessionStorage.getItem('complaints_all');
    const allComplaints = allStored ? JSON.parse(allStored) : [];
    allComplaints.push(newComplaint);
    window.sessionStorage.setItem('complaints_all', JSON.stringify(allComplaints));

    alert('Complaint submitted successfully!');
    this.setState({ submissionType: 'Public', subject: '', description: '', uploadedFilesInfo: [], fileError: '' });
  };

  getFileIcon(fileType) {
    if (fileType.startsWith('image/')) return <FaRegImage size={25} />;
    if (fileType.startsWith('video/')) return <FaRegFileVideo size={25} />;
    if (fileType === 'application/pdf') return <FaRegFilePdf size={25} />;
    return <FaRegFileAlt size={25} />;
  }

  render() {
    const { username, submissionType, subject, description, uploadedFilesInfo, fileError } = this.state;

    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 pt-24 px-4 md:px-6 flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg max-w-xl w-full p-6 md:p-8 flex flex-col mb-20 md:mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-center bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
              Submit Complaint
            </h2>
            <p className="text-center text-sm md:text-base text-purple-700 mb-4">
              Welcome, {username || 'User'}!
            </p>

            <div className="flex gap-2 mb-3">
              {['Public', 'Anonymous'].map((type) => (
                <button
                  key={type}
                  onClick={() => this.setSubmissionType(type)}
                  className={`flex-1 py-2 rounded-2xl font-semibold transition-all text-sm md:text-base ${
                    submissionType === type
                      ? 'bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-purple-700 border border-purple-300 hover:bg-purple-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <input
              name="subject"
              placeholder="Subject"
              value={subject}
              onChange={this.handleChange}
              className="w-full p-2 md:p-3 mb-3 rounded-xl border border-purple-300 bg-white/80 text-purple-700 font-semibold placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <textarea
              name="description"
              placeholder="Description"
              value={description}
              onChange={this.handleChange}
              className="w-full p-2 md:p-3 mb-3 rounded-xl border border-purple-300 bg-white/80 text-purple-700 font-semibold placeholder-purple-400 min-h-[80px] resize-none focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            {/* File Upload Section */}
            <div className="mb-3">
              <label className="block text-purple-700 font-bold mb-1">Attachments (Optional)</label>
              <div className="border-2 border-dashed border-purple-400 rounded-2xl p-3 flex flex-col items-center">
                <p className="text-sm text-purple-700 mb-2">Attach images, videos, or documents. Max 50MB.</p>
                {fileError && <p className="text-red-600 text-sm mb-2">{fileError}</p>}
                <input
                  type="file"
                  ref={this.fileInputRef}
                  multiple
                  style={{ display: 'none' }}
                  accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.rtf,.odt,.mp4,.avi,.mov,.mkv,.wmv"
                  onChange={this.onFileSelected}
                />
                <button
                  onClick={() => this.fileInputRef.current.click()}
                  className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white px-5 py-2 rounded-2xl font-bold text-sm md:text-base hover:scale-105 transition-transform shadow-md"
                >
                  Upload Files
                </button>
              </div>

              {uploadedFilesInfo.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-3 justify-center">
                  {uploadedFilesInfo.map((file, idx) => (
                    <div key={idx} className="relative flex flex-col items-center">
                      <span className="text-purple-700 mb-1">{this.getFileIcon(file.type)}</span>
                      {file.type.startsWith('image/') ? (
                        <img src={file.base64} alt={file.name} className="w-16 h-16 rounded-lg object-cover border border-purple-300" />
                      ) : file.type.startsWith('video/') ? (
                        <video src={file.base64} className="w-16 h-16 rounded-lg border border-purple-300" controls />
                      ) : (
                        <span className="text-xs text-purple-700 text-center">{file.name}</span>
                      )}
                      <button
                        onClick={() => this.handleDeleteMedia(idx)}
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-pink-500 text-white flex items-center justify-center text-xs hover:bg-red-600"
                      >
                        <FaRegTrashAlt />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={this.submitComplaint}
              className="w-full py-2 md:py-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white rounded-2xl font-bold shadow-md hover:scale-105 transition-transform"
            >
              Submit Complaint
            </button>
          </div>

          {/* 🌈 Floating Glass-Style Bottom Navigation */}
                  <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-lg shadow-lg border border-gray-200 flex justify-between items-center rounded-full px-4 py-2 w-[90%] max-w-md transition-all duration-300 hover:shadow-xl z-50">
                    {/* Dashboard */}
                    <a
                      href="/dashboard"
                      className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-all group"
                    >
                      <FaHome className="text-lg md:text-xl mb-1 group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-semibold">Dashboard</span>
                    </a>
          
                    {/* Submit Complaint */}
                    <a
                      href="/complaints"
                      className="flex flex-col items-center text-gray-600 hover:text-yellow-500 transition-all group"
                    >
                      <FaPlusSquare className="text-lg md:text-xl mb-1 group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-semibold text-center">Submit</span>
                    </a>
          
                    {/* My Complaints */}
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
          
                    {/* Profile */}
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

export default Complaints;
