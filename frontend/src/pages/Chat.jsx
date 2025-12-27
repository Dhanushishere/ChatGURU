import React, { useState, useEffect, useContext, useRef } from 'react';
import client from '../api/client';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Chat = () => {
    const [conversations, setConversations] = useState([]);
    const [currentConversationId, setCurrentConversationId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const { logout, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    const [showModal, setShowModal] = useState(false);
    const [newChatTitle, setNewChatTitle] = useState('');

    // Rename state
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');

    // Theme state
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        fetchConversations();
    }, []);

    useEffect(() => {
        if (currentConversationId) {
            fetchMessages(currentConversationId);
        }
    }, [currentConversationId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const fetchConversations = async () => {
        try {
            const res = await client.get('/chat/conversations/');
            setConversations(res.data);
            if (res.data.length > 0 && !currentConversationId) {
                setCurrentConversationId(res.data[0].id);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMessages = async (id) => {
        try {
            const res = await client.get(`/chat/conversations/${id}/messages/`);
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleNewChat = () => {
        setNewChatTitle('');
        setShowModal(true);
    };

    const createChat = async () => {
        if (!newChatTitle.trim()) return;
        try {
            const res = await client.post('/chat/conversations/', { title: newChatTitle });
            setConversations([res.data, ...conversations]);
            setCurrentConversationId(res.data.id);
            setMessages([]);
            setShowModal(false);
        } catch (err) {
            console.error(err);
        }
    };

    const deleteConversation = async (id, e) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this conversation?')) return;
        try {
            await client.delete(`/chat/conversations/${id}/`);
            setConversations(conversations.filter(c => c.id !== id));
            if (currentConversationId === id) {
                setCurrentConversationId(null);
                setMessages([]);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const startRename = (c, e) => {
        e.stopPropagation();
        setEditingId(c.id);
        setEditTitle(c.title || '');
    };

    const saveRename = async (id) => {
        if (!editTitle.trim()) return;
        try {
            const res = await client.put(`/chat/conversations/${id}/`, { title: editTitle });
            setConversations(conversations.map(c => c.id === id ? res.data : c));
            setEditingId(null);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentConversationId) return;

        try {
            await client.post(`/chat/conversations/${currentConversationId}/messages/`, {
                content: newMessage
            });
            setNewMessage('');
            fetchMessages(currentConversationId);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="flex h-screen bg-base-100 text-base-content font-sans overflow-hidden">
            {/* Sidebar */}
            <div className="w-72 flex flex-col bg-base-200 border-r border-base-300 transition-all duration-300">
                <div className="p-4">
                    <button
                        onClick={handleNewChat}
                        className="btn btn-ghost btn-sm w-full justify-start gap-3 rounded-full hover:bg-base-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="font-medium">New chat</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-2 space-y-1">
                    <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-base-content/50">Recent</div>
                    {conversations.map(c => (
                        <div
                            key={c.id}
                            onClick={() => setCurrentConversationId(c.id)}
                            className={`group relative flex items-center w-full text-left px-4 py-2 rounded-full text-sm transition-colors cursor-pointer ${c.id === currentConversationId
                                ? 'bg-base-300 font-medium'
                                : 'hover:bg-base-300'
                                }`}
                        >
                            {editingId === c.id ? (
                                <input
                                    autoFocus
                                    className="bg-transparent border-none outline-none w-full"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    onBlur={() => saveRename(c.id)}
                                    onKeyPress={(e) => e.key === 'Enter' && saveRename(c.id)}
                                />
                            ) : (
                                <>
                                    <span className="truncate flex-1">{c.title || 'Untitled chat'}</span>
                                    <div className="hidden group-hover:flex items-center gap-1">
                                        <button onClick={(e) => startRename(c, e)} className="p-1 hover:text-primary transition-colors">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                            </svg>
                                        </button>
                                        <button onClick={(e) => deleteConversation(c.id, e)} className="p-1 hover:text-error transition-colors">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-base-300 space-y-2">
                    <button
                        onClick={toggleTheme}
                        className="btn btn-ghost btn-sm w-full justify-start gap-3 rounded-full hover:bg-base-300"
                    >
                        {theme === 'light' ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 18v1m9-9h1M3 9h1m12.728-4.272l.707.707M6.343 17.657l.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                            </svg>
                        )}
                        <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
                    </button>
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="btn btn-ghost btn-sm w-full justify-start gap-3 rounded-full text-error hover:bg-error/10"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative">
                {/* Header */}
                <div className="h-14 flex items-center justify-between px-6 border-b border-base-300 bg-base-100/80 backdrop-blur-md z-10">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-semibold tracking-tight">ChatGURU</span>
                        <span className="badge badge-sm badge-ghost font-normal">Advanced</span>
                    </div>
                    {/* User Icon on Right Corner */}
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold">
                                {user?.username?.charAt(0).toUpperCase() || 'U'}
                            </div>
                        </div>
                        <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-200 rounded-box w-52 border border-base-300">
                            <li><a className="font-semibold">{user?.username || 'User'}</a></li>
                            <li><a>Settings</a></li>
                            <li className="future-update"><a>Future Update: Billing</a></li>
                            <li><a onClick={() => { logout(); navigate('/'); }} className="text-error">Logout</a></li>
                        </ul>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto">
                    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
                        {messages.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-20">
                                <h1 className="text-4xl font-medium tracking-tight text-base-content/90">
                                    Hello, how can I help you today?
                                </h1>
                                <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
                                    {['Write a story', 'Explain code', 'Plan a trip', 'Summarize text'].map(item => (
                                        <button
                                            key={item}
                                            onClick={() => setNewMessage(item)}
                                            className="p-4 text-left border border-base-300 rounded-2xl hover:bg-base-200 transition-colors text-sm"
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            messages.map(m => (
                                <div
                                    key={m.id}
                                    className={`flex gap-4 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    {m.sender === 'bot' && (
                                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-content flex-shrink-0 mt-1">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                        </div>
                                    )}
                                    <div className={`max-w-[85%] ${m.sender === 'user' ? 'bg-base-200 px-4 py-3 rounded-2xl' : ''}`}>
                                        <p className="text-base leading-relaxed whitespace-pre-wrap">
                                            {m.content}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-4 bg-base-100">
                    <div className="max-w-3xl mx-auto relative">
                        <form onSubmit={handleSendMessage} className={`relative flex items-end gap-2 bg-base-200 rounded-3xl p-2 pl-4 border transition-all rgb-shadow-input ${theme === 'light' ? 'border-2 border-primary/30' : 'border-transparent focus-within:border-base-300'}`}>
                            {/* Future Update: Image Upload */}
                            <button type="button" className="p-3 text-base-content/50 hover:text-primary transition-colors future-update">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </button>

                            <textarea
                                className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-3 max-h-48 text-base"
                                placeholder="Enter a prompt here"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage(e);
                                    }
                                }}
                                rows={1}
                            />

                            {/* Future Update: Voice Chat */}
                            <button type="button" className="p-3 text-base-content/50 hover:text-primary transition-colors future-update">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                                </svg>
                            </button>

                            <button
                                type="submit"
                                className={`p-3 rounded-full transition-colors ${newMessage.trim() ? 'text-primary hover:bg-base-300' : 'text-base-content/30 cursor-not-allowed'}`}
                                disabled={!newMessage.trim()}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </button>
                        </form>
                        <p className="text-[10px] text-center mt-2 text-base-content/40">
                            ChatGURU may display inaccurate info, including about people, so double-check its responses.
                        </p>
                    </div>
                </div>
            </div>

            {/* New Chat Modal */}
            {showModal && (
                <div className="modal modal-open">
                    <div className="modal-box bg-base-100 border border-base-300 rounded-3xl shadow-2xl">
                        <h3 className="font-bold text-lg mb-4">New chat</h3>
                        <div className="form-control">
                            <input
                                type="text"
                                value={newChatTitle}
                                onChange={(e) => setNewChatTitle(e.target.value)}
                                placeholder="Chat title"
                                className="input input-bordered w-full rounded-xl focus:outline-none focus:border-primary"
                                autoFocus
                                onKeyPress={(e) => e.key === 'Enter' && createChat()}
                            />
                        </div>
                        <div className="modal-action">
                            <button onClick={() => setShowModal(false)} className="btn btn-ghost rounded-full">Cancel</button>
                            <button onClick={createChat} className="btn btn-primary rounded-full px-6">Create</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chat;
