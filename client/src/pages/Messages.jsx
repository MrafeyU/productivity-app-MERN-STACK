
import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Messages() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  // Fetch other users
  useEffect(() => {
    api.get('/api/users')
      .then(res => setUsers(res.data.filter(u => u._id !== user._id)))
      .catch(err => console.error('Fetch users error:', err));
  }, [user]);

  // Open a conversation
  const openChat = async (u) => {
    setActive(u);
    try {
      const { data } = await api.get(`/api/messages/${u._id}`);
      setMessages(data);
    } catch (err) {
      console.error('Fetch messages error:', err);
    }
  };

  // Send a message
  const send = async () => {
    if (!text.trim() || !active) return;
    try {
      const { data } = await api.post('/api/messages', {
        to: active._id,
        content: text
      });
      setMessages(m => [...m, data]); // append new message
      setText('');
    } catch (err) {
      console.error('Send message error:', err);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-6 h-[70vh]">
      {/* Users list */}
      <div className="bg-bg-white dark:bg-gray-700 rounded-xl2 p-4 shadow-soft overflow-y-auto">
        <div className="font-medium dark:text-gray-100 mb-2">Conversations</div>
        <div className="space-y-2">
          {users.map(u => (
            <button
              key={u._id}
              onClick={() => openChat(u)}
              className={'w-full text-left p-3 rounded-lg ' + (active?._id===u._id?'bg-primary text-white':'bg-bg')}
            >
              <div className="font-medium">{u.name}</div>
              <div className="text-sm">{u.email}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat panel */}
      <div className="col-span-2 bg-bg-white dark:bg-gray-700 rounded-xl2 p-4 shadow-soft flex flex-col">
        <div className="font-medium dark:text-gray-100 mb-2">
          {active ? active.name : 'Select a conversation'}
        </div>
        <div className="flex-1 overflow-y-auto space-y-2">
          {messages.map((m,i) => (
            <div
              key={i}
              className={
                'max-w-[70%] p-2 rounded-lg ' +
                (m.from === user._id ? 'bg-primary text-white self-end ml-auto' : 'bg-bg')
              }
            >
              {m.content}
            </div>
          ))}
        </div>
        {active && (
          <div className="mt-2 flex gap-2">
            <input
              className="flex-1 bg-bg rounded-lg px-3 py-2"
              value={text}
              onChange={(e)=>setText(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={send} className="px-4 py-2 bg-primary text-white rounded-lg">Send</button>
          </div>
        )}
      </div>
    </div>
  );
}
