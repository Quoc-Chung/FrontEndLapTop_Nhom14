import React, { useState, useRef, useEffect } from 'react';
import { CloseOutlined, SendOutlined } from '@ant-design/icons';
import { Bot } from 'lucide-react';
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
    const chatContentRef = useRef(null);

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
        return 'Cảm ơn bạn đã liên hệ! Để được tư vấn chi tiết hơn, bạn có thể:\n1. Xem sản phẩm tại trang tìm kiếm\n2. Chat với quản trị viên (icon xanh bên trái)\n3. Liên hệ hotline: 1800-123-4567\n\nBạn có câu hỏi gì khác không?';
    };

    const sendMessage = async () => {
        if (!messageInput.trim()) return;

        const userMessage = {
            id: Date.now(),
            sender: 'user',
            content: messageInput.trim(),
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setMessageInput('');
        setIsTyping(true);

        // Simulate AI thinking time
        setTimeout(() => {
            const aiResponse = {
                id: Date.now() + 1,
                sender: 'ai',
                content: getAIResponse(userMessage.content),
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
        <div className={`chat-box-container ai-chat-container ${showAIChat ? "show" : ""}`}>
            {showAIChat && (
                <div className="chat-box ai-chat-box">
                    <div className="chat-header ai-chat-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Bot size={20} />
                            <span>Chat với AI Assistant</span>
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
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '15px',
                            overflowY: 'auto',
                            flexGrow: 1,
                            background: '#fafafa'
                        }}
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
                                    <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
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

                    <div className="chat-input">
                        <input
                            type="text"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Nhập câu hỏi và nhấn Enter..."
                        />
                        <button onClick={sendMessage} disabled={!messageInput.trim() || isTyping}>
                            <SendOutlined />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIChatBox;

