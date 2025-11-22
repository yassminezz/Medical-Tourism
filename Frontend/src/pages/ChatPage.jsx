import { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getConversation, sendMessage } from '../services/chatService';
import { DoctorAuthContext } from '../context/DoctorAuthContext';
import { AuthContext } from '../context/AuthContext';

const ChatPage = () => {
  const { userId: paramUserId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor } = useContext(DoctorAuthContext);
  const { user } = useContext(AuthContext);

  const currentUser = user || doctor;
  const isDoctor = !!doctor;
  const messagesEndRef = useRef(null);

  const userId = paramUserId || location.state?.doctorId || location.state?.patientId;
  const userName = location.state?.doctorName || location.state?.patientName || "User";

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);

  const lastMessageIdRef = useRef(0);
  const isSendingRef = useRef(false);

  // ======================
  // INITIAL LOAD + POLLING
  // ======================
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    let isActive = true;
    let intervalId = null;

    const fetchNewMessages = async () => {
      if (!isActive) return;

      try {
        const lastId = lastMessageIdRef.current;
        const newMsgs = await getConversation(userId, lastId);

        if (newMsgs.length > 0) {
          setMessages(prev => {
            const realMessages = prev.filter(m => m.id > 0);
            return [...realMessages, ...newMsgs];
          });
          lastMessageIdRef.current = Math.max(...newMsgs.map(m => m.id));
          setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    const loadInitial = async () => {
      try {
        const data = await getConversation(userId, 0);
        if (isActive) {
          setMessages(data);
          if (data.length > 0) {
            lastMessageIdRef.current = Math.max(...data.map(m => m.id));
          }
          setLoading(false);
        }
      } catch (error) {
        console.error("Load error:", error);
        if (isActive) setLoading(false);
      }
    };

    loadInitial();
    intervalId = setInterval(fetchNewMessages, 1000);

    return () => {
      isActive = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [userId]);

  // ======================
  // SEND MESSAGE (TEXT + FILE)
  // ======================
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if ((!newMessage.trim() && !selectedFile) || !userId || isSendingRef.current) return;

    isSendingRef.current = true;

    const formData = new FormData();
    formData.append("recipientId", userId);
    if (newMessage.trim()) formData.append("message", newMessage.trim());
    if (selectedFile) formData.append("file", selectedFile);

    // Optimistic UI: temporary message
    const tempId = -Date.now();
    const tempMsg = {
      id: tempId,
      message: newMessage.trim(),
      fileUrl: selectedFile ? URL.createObjectURL(selectedFile) : "",
      senderType: isDoctor ? "Doctor" : "Patient",
      createdAt: new Date().toISOString(),
      patientId: isDoctor ? userId : currentUser.id,
      doctorId: isDoctor ? currentUser.id : userId,
      patientName: !isDoctor ? `${currentUser.firstName} ${currentUser.lastName}` : userName,
      doctorName: isDoctor ? `Dr. ${currentUser.firstName} ${currentUser.lastName}` : userName,
      patientProfilePicture: !isDoctor ? currentUser.profilePicture : null,
      doctorProfilePicture: isDoctor ? currentUser.imageUrl : null,
    };

    setMessages(prev => [...prev, tempMsg]);
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    setNewMessage("");
    setSelectedFile(null);

    try {
      await sendMessage(formData, true); // 'true' indicates file upload
    } catch (err) {
      console.error("Send error:", err);
      setMessages(prev => prev.filter(m => m.id !== tempId));
      if (newMessage.trim()) setNewMessage(newMessage.trim());
    } finally {
      isSendingRef.current = false;
    }
  };

  // ======================
  // FILE SELECTION
  // ======================
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
  };

  // ======================
  // UI
  // ======================
  return (
    <>
      {/* Navbar */}
      {isDoctor ? (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
          <div className="container">
            <span className="navbar-brand">
              <i className="fas fa-heartbeat" style={{ color: "#38A169" }}></i> NileCare - Doctor Portal
            </span>
            <button className="btn btn-outline-success btn-sm" onClick={() => navigate("/doctor/dashboard")}>
              <i className="bi bi-arrow-left"></i> Back to Dashboard
            </button>
          </div>
        </nav>
      ) : <Navbar />}

      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {!userId ? (
              <div className="alert alert-warning">
                Please select a doctor or patient to start chatting.
              </div>
            ) : (
              <div className="card">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">Chat with {userName}</h5>
                </div>

                {/* Messages */}
                <div className="card-body" style={{ height: "500px", overflowY: "auto" }}>
                  {loading ? (
                    <div className="text-center"><div className="spinner-border"></div></div>
                  ) : messages.length === 0 ? (
                    <p className="text-muted">No messages yet.</p>
                  ) : (
                    <>
                      {messages.map((msg, idx) => (
                        <div key={idx} className={`mb-3 d-flex ${msg.senderType === (isDoctor ? "Doctor" : "Patient") ? "justify-content-end" : "justify-content-start"}`}>
                          {/* Profile */}
                          {msg.senderType !== (isDoctor ? "Doctor" : "Patient") && (
                            <img
                              src={msg.senderType === "Doctor" ? msg.doctorProfilePicture : msg.patientProfilePicture || "https://avatar.iran.liara.run/public/10"}
                              className="rounded-circle me-2"
                              style={{ width: "40px", height: "40px", objectFit: "cover" }}
                              onError={(e) => { e.target.src = "https://avatar.iran.liara.run/public/10"; }}
                            />
                          )}

                          {/* Message */}
                          <div className={`d-inline-block p-2 rounded ${msg.senderType === (isDoctor ? "Doctor" : "Patient") ? "bg-primary text-white" : "bg-light"}`} style={{ maxWidth: "70%" }}>
                            <small className="fw-bold d-block">{msg.senderType === "Patient" ? msg.patientName : msg.doctorName}</small>
                            <p className="mb-1">
                              {msg.fileUrl ? (
                                <a href={msg.fileUrl} target="_blank" rel="noopener noreferrer">📄 Download File</a>
                              ) : msg.message}
                            </p>
                            <small className={msg.senderType === (isDoctor ? "Doctor" : "Patient") ? "text-white-50" : "text-muted"}>
                              {new Date(msg.createdAt).toLocaleTimeString()}
                            </small>
                          </div>

                          {msg.senderType === (isDoctor ? "Doctor" : "Patient") && (
                            <img
                              src={msg.senderType === "Doctor" ? msg.doctorProfilePicture : msg.patientProfilePicture || "https://avatar.iran.liara.run/public/10"}
                              className="rounded-circle ms-2"
                              style={{ width: "40px", height: "40px", objectFit: "cover" }}
                              onError={(e) => { e.target.src = "https://avatar.iran.liara.run/public/10"; }}
                            />
                          )}
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </>
                  )}
                </div>

                {/* Input */}
                <div className="card-footer">
                  <form onSubmit={handleSendMessage}>
                    <div className="input-group">
                      <input type="file" id="fileUpload" style={{ display: "none" }} onChange={handleFileUpload} />
                      <button className="btn btn-outline-secondary" type="button" onClick={() => document.getElementById("fileUpload").click()}>
                        <i className="bi bi-paperclip"></i>
                      </button>
                      {selectedFile && <span className="ms-2">{selectedFile.name}</span>}

                      <input type="text" className="form-control" placeholder="Type your message..."
                        value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
                        disabled={isSendingRef.current} />

                      <button className="btn btn-primary" type="submit"
                        disabled={(!newMessage.trim() && !selectedFile) || isSendingRef.current}>
                        Send
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatPage;
