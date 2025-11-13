import React, { useState, useRef, useEffect } from 'react';
import { CloseOutlined, SendOutlined } from '@ant-design/icons';
import { Bot, Image as ImageIcon } from 'lucide-react';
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

    // Simulate AI response
    const getAIResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase();
        
        // Simple keyword-based responses
        if (lowerMessage.includes('laptop') || lowerMessage.includes('máy tính')) {
            return 'Chúng tôi có nhiều loại laptop: Gaming, Văn phòng, Đồ họa, và Mỏng nhẹ. Bạn muốn tìm loại nào? Bạn có thể vào trang tìm kiếm để xem chi tiết sản phẩm.';
        }
        if (lowerMessage.includes('giá') || lowerMessage.includes('price')) {
            return 'Giá sản phẩm của chúng tôi rất cạnh tranh. Bạn có thể xem giá chi tiết trên trang sản phẩm. Ngoài ra, chúng tôi thường có các chương trình khuyến mãi và mã giảm giá.';
        }
        if (lowerMessage.includes('bảo hành') || lowerMessage.includes('warranty')) {
            return 'Tất cả sản phẩm của chúng tôi đều có bảo hành chính hãng từ 12-36 tháng tùy sản phẩm. Chúng tôi cũng có chính sách đổi trả trong 30 ngày.';
        }
        if (lowerMessage.includes('giao hàng') || lowerMessage.includes('delivery')) {
            return 'Chúng tôi giao hàng toàn quốc. Đơn hàng trên 1 triệu đồng được miễn phí vận chuyển. Thời gian giao hàng từ 1-3 ngày làm việc.';
        }
        if (lowerMessage.includes('xin chào') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return 'Xin chào! Rất vui được hỗ trợ bạn. Bạn cần tư vấn về sản phẩm nào?';
        }
        if (lowerMessage.includes('cảm ơn') || lowerMessage.includes('thank')) {
            return 'Không có gì! Nếu bạn cần hỗ trợ thêm, đừng ngần ngại hỏi tôi nhé!';
        }
        
        // Default response
        return 'Cảm ơn bạn đã liên hệ! Để được tư vấn chi tiết hơn, bạn có thể:\n1. Xem sản phẩm tại trang tìm kiếm\n2. Chat với quản trị viên (icon xanh bên trái)\n3. Liên hệ hotline: 0365419076\n\nBạn có câu hỏi gì khác không?';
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
        if (!messageInput.trim() && !selectedImage) return;

        const userMessage = {
            id: Date.now(),
            sender: 'user',
            content: messageInput.trim(),
            image: imagePreview || null,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setMessageInput('');
        setSelectedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        setIsTyping(true);

        // Simulate AI thinking time
        setTimeout(() => {
            const aiResponse = {
                id: Date.now() + 1,
                sender: 'ai',
                content: userMessage.image 
                    ? 'Cảm ơn bạn đã gửi ảnh! Tôi đã nhận được ảnh của bạn. Bạn có thể mô tả thêm về ảnh này không?'
                    : getAIResponse(userMessage.content),
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1000);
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
                            onClick={sendMessage} 
                            disabled={(!messageInput.trim() && !selectedImage) || isTyping}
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

