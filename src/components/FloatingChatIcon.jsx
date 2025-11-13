import React, { useState, useContext } from 'react';
import { MessageCircle, X } from 'lucide-react';
import ChatBox from '../page/client/SupportChat';
import khImg from '../assets/kh.jpg';
import '../page/style/ChatBox.css';
import { NotificationContext } from './NotificationProvider';

const FloatingChatIcon = () => {
    const [showChatBox, setShowChatBox] = useState(false);
    const notification = useContext(NotificationContext);
    
    const [userData] = useState(() => {
        const savedUser = localStorage.getItem('USER_LOGIN');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const toggleChatBox = () => {
        if (!userData) {
            notification.warning({
                message: 'Thông báo',
                description: 'Vui lòng đăng nhập để chat với quản trị viên!',
                placement: 'topRight',
            });
            return;
        }
        setShowChatBox(!showChatBox);
    };

    // Luôn hiển thị icon, không phụ thuộc vào đăng nhập

    return (
        <>
            {/* Floating Chat Icon */}
            <div 
                className={`floating-chat-icon ${showChatBox ? 'active' : ''}`}
                onClick={toggleChatBox}
            >
                {showChatBox ? (
                    <X className="chat-icon-close" />
                ) : (
                    <>
                        <img src={khImg} alt="Chat Icon" className="chat-icon-image" />
                        <span className="chat-badge">💬</span>
                    </>
                )}
            </div>

            {/* Chat Box */}
            <ChatBox showChatBox={showChatBox} toggleChatBox={toggleChatBox} />
        </>
    );
};

export default FloatingChatIcon;

