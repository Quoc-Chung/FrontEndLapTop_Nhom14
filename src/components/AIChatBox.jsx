import React, { useState, useRef, useEffect } from 'react';
import { CloseOutlined, SendOutlined } from '@ant-design/icons';
import { Bot, Image as ImageIcon } from 'lucide-react';
import Axios from 'axios';
import { USER_LOGIN } from '../Utils/Setting/Config';
import '../page/style/ChatBox.css';

const AIChatBox = ({ showAIChat, toggleAIChat }) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'ai',
            content: 'Xin chào! Tôi là AI Assistant của Proshop. Tôi có thể giúp bạn tìm kiếm sản phẩm, tư vấn về laptop, hoặc trả lời các câu hỏi khác. Bạn cần hỗ trợ gì?',
            timestamp: new Date()
        }
    ]);
    const [messageInput, setMessageInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const chatContentRef = useRef(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (showAIChat) {
            scrollToBottom();
        }
    }, [showAIChat, messages]);

    const scrollToBottom = () => {
        if (chatContentRef.current) {
            setTimeout(() => {
                chatContentRef.current.scrollTo({
                    top: chatContentRef.current.scrollHeight,
                    behavior: 'smooth',
                });
            }, 100);
        }
    };

    // Call AI API
    const getAIResponse = async (message, file = null) => {
        console.log('getAIResponse called with:', { message, hasFile: !!file });
        
        try {
            // Get username from localStorage
            const savedUser = localStorage.getItem(USER_LOGIN);
            const userData = savedUser ? JSON.parse(savedUser) : null;
            const username = userData?.username || 'guest';
            
            console.log('Username:', username);

            // Create FormData
            const formData = new FormData();
            
            // Only append file if it exists (backend expects MultipartFile, not string)
            if (file) {
                formData.append('file', file);
                console.log('File appended to FormData:', file.name, file.type);
            } else {
                console.log('No file to append');
            }
            // Note: When file is null, we don't append it - backend will receive null MultipartFile
            
            // Append message (required = false, but we always send it, even if empty)
            formData.append('message', message || '');
            console.log('Message appended:', message || '(empty)');
            
            // Append username (required = true)
            formData.append('username', username);
            console.log('Username appended:', username);

            // Log FormData contents for debugging
            console.log('FormData entries:');
            for (let pair of formData.entries()) {
                console.log(pair[0] + ': ', pair[1]);
            }

            console.log('Sending POST request to: http://144.91.73.229:8097/chat-with-image-v2');
            
            // Call API - Don't set Content-Type manually, let Axios set it with boundary automatically
            const response = await Axios.post(
                'http://144.91.73.229:8097/chat-with-image-v2',
                formData
            );
            
            console.log('API call successful!');

            // Log response for debugging
            console.log('API Response:', response.data);
            console.log('Response type:', typeof response.data);

            // Return the response string
            // API returns a string directly according to backend: String chatWidthImage(...)
            if (typeof response.data === 'string') {
                return response.data;
            }
            // If response is an object, try to extract message or stringify it
            if (typeof response.data === 'object' && response.data !== null) {
                return response.data?.message || JSON.stringify(response.data);
            }
            // Fallback
            return String(response.data || 'Xin lỗi, tôi không thể xử lý yêu cầu này. Vui lòng thử lại.');
        } catch (error) {
            console.error('Error calling AI API:', error);
            console.error('Error response:', error.response);
            console.error('Error status:', error.response?.status);
            console.error('Error data:', error.response?.data);
            console.error('Error message:', error.message);
            console.error('Error config:', error.config);
            
            // Handle different error types
            if (error.response) {
                // Server responded with error status
                const errorMessage = error.response.data?.message || error.response.data || `Server error: ${error.response.status}`;
                return `Xin lỗi, đã có lỗi xảy ra khi kết nối với AI: ${errorMessage}. Vui lòng thử lại sau.`;
            } else if (error.request) {
                // Request was made but no response received
                console.error('No response received:', error.request);
                return 'Xin lỗi, không nhận được phản hồi từ server. Vui lòng kiểm tra kết nối mạng và thử lại.';
            } else {
                // Error setting up request
                return `Xin lỗi, đã có lỗi xảy ra: ${error.message}. Vui lòng thử lại sau.`;
            }
        }
    };

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Vui lòng chọn file ảnh!');
                return;
            }
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Kích thước ảnh không được vượt quá 5MB!');
                return;
            }
            
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setSelectedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const sendMessage = async () => {
        console.log('sendMessage called', { messageInput, selectedImage });
        
        if (!messageInput.trim() && !selectedImage) {
            console.log('Message validation failed - no message and no image');
            return;
        }

        const userMessage = {
            id: Date.now(),
            sender: 'user',
            content: messageInput.trim(),
            image: imagePreview || null,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        const messageToSend = messageInput.trim();
        const fileToSend = selectedImage;
        setMessageInput('');
        setSelectedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        setIsTyping(true);

        console.log('Calling AI API with:', { message: messageToSend, hasFile: !!fileToSend });
        
        try {
            // Call AI API
            // If no message but has image, send empty message (backend will handle it)
            const aiResponseText = await getAIResponse(messageToSend || '', fileToSend);
            console.log('AI Response received:', aiResponseText);
            
            const aiResponse = {
                id: Date.now() + 1,
                sender: 'ai',
                content: aiResponseText,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiResponse]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorResponse = {
                id: Date.now() + 1,
                sender: 'ai',
                content: 'Xin lỗi, đã có lỗi xảy ra khi xử lý tin nhắn của bạn. Vui lòng thử lại sau.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorResponse]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div 
            className={`ai-chat-container ${showAIChat ? "show" : ""}`}
            style={{
                position: 'fixed',
                bottom: '100px',
                right: '30px',
                left: 'auto',
                width: '320px',
                height: '450px',
                maxWidth: '320px',
                maxHeight: '450px',
                minWidth: '320px',
                minHeight: '300px',
                display: showAIChat ? 'flex' : 'none',
                flexDirection: 'column',
                zIndex: 1000,
                boxSizing: 'border-box'
            }}
        >
            {showAIChat && (
                <div 
                    className="chat-box ai-chat-box"
                    style={{
                        width: '100%',
                        height: '100%',
                        maxWidth: '100%',
                        maxHeight: '100%',
                        boxSizing: 'border-box'
                    }}
                >
                    <div className="chat-header ai-chat-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Bot size={20} />
                            <span>AI Nhóm 14 Proshop</span>
                        </div>
                        {showAIChat && (
                            <button onClick={toggleAIChat} className="close-button">
                                <CloseOutlined />
                            </button>
                        )}
                    </div>

                    <div className="chat-intro ai-chat-intro">
                        <p>🤖 Tôi là AI Assistant của Proshop. Tôi có thể giúp bạn tìm kiếm sản phẩm, tư vấn về laptop, hoặc trả lời các câu hỏi khác.</p>
                    </div>

                    <div
                        className="chat-content"
                        ref={chatContentRef}
                    >
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                style={{
                                    display: 'flex',
                                    justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                    marginBottom: '12px'
                                }}
                            >
                                <div
                                    style={{
                                        maxWidth: '75%',
                                        padding: '10px 14px',
                                        borderRadius: '12px',
                                        backgroundColor: msg.sender === 'user' ? '#1890ff' : '#fff',
                                        color: msg.sender === 'user' ? '#fff' : '#333',
                                        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                                        wordWrap: 'break-word',
                                        lineHeight: '1.4'
                                    }}
                                >
                                    {msg.sender === 'ai' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                            <Bot size={14} />
                                            <strong style={{ fontSize: '12px', opacity: 0.8 }}>AI Assistant</strong>
                                        </div>
                                    )}
                                    {msg.image && (
                                        <div style={{ marginBottom: '8px', borderRadius: '8px', overflow: 'hidden' }}>
                                            <img 
                                                src={msg.image} 
                                                alt="Uploaded" 
                                                style={{ 
                                                    maxWidth: '100%', 
                                                    maxHeight: '200px', 
                                                    objectFit: 'cover',
                                                    borderRadius: '8px',
                                                    display: 'block'
                                                }} 
                                            />
                                        </div>
                                    )}
                                    {msg.content && (
                                        <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
                                <div
                                    style={{
                                        padding: '10px 14px',
                                        borderRadius: '12px',
                                        backgroundColor: '#fff',
                                        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
                                    }}
                                >
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#999', animation: 'typing 1.4s infinite' }}></span>
                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#999', animation: 'typing 1.4s infinite 0.2s' }}></span>
                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#999', animation: 'typing 1.4s infinite 0.4s' }}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {imagePreview && (
                        <div style={{ 
                            padding: '10px 15px', 
                            borderTop: '1px solid #e8e8e8',
                            background: '#fafafa',
                            position: 'relative'
                        }}>
                            <div style={{ 
                                position: 'relative', 
                                display: 'inline-block',
                                borderRadius: '8px',
                                overflow: 'hidden'
                            }}>
                                <img 
                                    src={imagePreview} 
                                    alt="Preview" 
                                    style={{ 
                                        maxWidth: '150px', 
                                        maxHeight: '150px', 
                                        display: 'block',
                                        borderRadius: '8px'
                                    }} 
                                />
                                <button
                                    onClick={removeImage}
                                    style={{
                                        position: 'absolute',
                                        top: '4px',
                                        right: '4px',
                                        background: 'rgba(0, 0, 0, 0.6)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '50%',
                                        width: '24px',
                                        height: '24px',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '14px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    )}
                    <div className="chat-input">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageSelect}
                            style={{ display: 'none' }}
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#667eea',
                                cursor: 'pointer',
                                padding: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(102, 126, 234, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent';
                            }}
                            title="Gửi ảnh"
                        >
                            <ImageIcon size={20} />
                        </button>
                        <input
                            type="text"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Nhập câu hỏi và nhấn Enter..."
                            style={{ flex: 1 }}
                        />
                        <button 
                            onClick={(e) => {
                                console.log('Send button clicked');
                                e.preventDefault();
                                sendMessage();
                            }} 
                            disabled={(!messageInput.trim() && !selectedImage) || isTyping}
                            style={{ cursor: ((!messageInput.trim() && !selectedImage) || isTyping) ? 'not-allowed' : 'pointer' }}
                        >
                            <SendOutlined />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIChatBox;

