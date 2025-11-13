import React, { useState } from 'react';
import { Bot, X } from 'lucide-react';
import AIChatBox from './AIChatBox';
import '../page/style/ChatBox.css';

const FloatingAIChatIcon = () => {
    const [showAIChat, setShowAIChat] = useState(false);

    const toggleAIChat = () => {
        setShowAIChat(!showAIChat);
    };

    return (
        <>
            {/* Floating AI Chat Icon */}
            <div 
                className={`floating-ai-chat-icon ${showAIChat ? 'active' : ''}`}
                onClick={toggleAIChat}
                title="Chat với AI"
            >
                {showAIChat ? (
                    <X className="chat-icon-close" />
                ) : (
                    <>
                        <Bot className="ai-icon" size={28} />
                        <span className="chat-badge">🤖</span>
                    </>
                )}
            </div>

            {/* AI Chat Box */}
            <AIChatBox showAIChat={showAIChat} toggleAIChat={toggleAIChat} />
        </>
    );
};

export default FloatingAIChatIcon;

