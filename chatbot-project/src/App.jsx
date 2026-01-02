import { useEffect, useState } from 'react'
import { Chatbot } from 'supersimpledev';
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

export default function App() {
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem('messages')) || []
  );

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    Chatbot.addResponses({
      'Oi': 'Olá! Como posso ajudar você hoje? 😊',
      'Tudo bem?': 'Tudo ótimo por aqui, e com você?',
      'Qual o seu nome?': 'Eu sou o seu Chatbot de estudos!',
      'O que você faz?': 'Eu ajudo você a praticar React e JavaScript.',

      'Que horas são?': () => {
        return `Agora são exatamente ${new Date().toLocaleTimeString('pt-BR')}.`;
      },

      'Tchau': 'Até logo! Volte sempre que precisar de ajuda.'
    });
  }, []);

  // const [chatMessages, setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  return (
    <div className="app-container">
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

