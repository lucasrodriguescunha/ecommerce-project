import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import LoadingSpinnerGif from '../assets/loading-spinner.gif'
import dayjs from 'dayjs';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    if (isLoading || inputText.trim() === '') return;

    setIsLoading(true);

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
        timeSent: dayjs().valueOf()
      }
    ];

    const loadingMessage = {
      message: (
        <img
          src={LoadingSpinnerGif}
          style={{ height: '40px', margin: '-15px' }}
        />
      ),
      sender: 'robot',
      id: 'loading-id'
    };

    setChatMessages([
      ...newChatMessages,
      loadingMessage
    ]);

    setInputText('');

    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        timeSent: dayjs().valueOf()
      }
    ]);

    setIsLoading(false);
  }

  function handleClearChatMessage() {
    setChatMessages([]);
    localStorage.setItem('messages', JSON.stringify([]))
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') sendMessage();
    if (event.key === 'Escape') setInputText('');
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Enviar uma mensagem para o chatbot"
        size="30"
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
        className="chat-input"
        // Opcional: desativar o input enquanto carrega
        disabled={isLoading}
      />
      <button
        onClick={sendMessage}
        className="send-button"
        // Desativa o botão se estiver carregando ou se o texto estiver vazio
        disabled={isLoading || inputText.trim() === ''}
      >
        Enviar
      </button>
      <button
        onClick={handleClearChatMessage}
        className="clear-button"
      >
        Limpar
      </button>
    </div>
  );
}