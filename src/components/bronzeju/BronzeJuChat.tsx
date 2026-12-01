'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  BRONZE_JU_INFO,
  ASSISTANT_QUICK_QUESTIONS,
  buildBronzeJuWhatsappUrl,
} from './bronzeJuData';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: {
    0: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface OpenBronzeChatDetail {
  question?: string;
}

const INITIAL_ASSISTANT_MESSAGE =
  'Olá! ☀️ Sou a Sol, assistente virtual especialista do Bronze da Jú. Posso esclarecer tudo sobre nossos procedimentos (Sol R$ 80, Masculino R$ 100, Cabine R$ 120 e Cabine + Banho de Lua R$ 150), preparo da pele, cuidados pós-bronze e agendamento. Como posso te ajudar hoje?';

function getSmartFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('preço') || q.includes('valor') || q.includes('quanto') || q.includes('cartão') || q.includes('pix')) {
    return 'Aqui está a Tabela Oficial do Bronze da Jú ☀️:\n• Bronzeamento Natural no Sol: R$ 80\n• Bronzeamento Masculino: R$ 100\n• Bronzeamento na Cabine (Sem Banho de Lua): R$ 120\n• Bronzeamento na Cabine (Com Banho de Lua): R$ 150\n\nEsses valores são para Pix ou Dinheiro. Também passamos cartão (com acréscimos). Quer reservar seu horário pelo WhatsApp (61) 99530-5970?';
  }
  if (q.includes('banho de lua')) {
    return 'O Banho de Lua clareia suavemente os pelos do corpo deixando-os douradinhos, renova a maciez e ilumina a pele — destacando ainda mais o contraste da marquinha! No Bronze da Jú, o combo completo de Bronzeamento na Cabine (20 min) + Banho de Lua sai por R$ 150 (Pix/Dinheiro). ✨';
  }
  if (q.includes('cabine') || q.includes('20 min') || q.includes('sol')) {
    return 'O Bronze Natural no Sol (R$ 80) é a sessão clássica ao ar livre com montagem personalizada da marquinha. Já o Bronze na Cabine (R$ 120 sem Banho de Lua ou R$ 150 com Banho de Lua) te deixa bronzeada em apenas 20 minutos, faça chuva ou faça sol, em qualquer estação do ano! ☀️';
  }
  if (q.includes('masculino') || q.includes('homem')) {
    return 'Sim! O Bronzeamento Masculino sai por R$ 100 (Pix/Dinheiro) e é feito com foco em um tom dourado uniforme, natural e saudável, sem aspecto artificial. Para escolher o melhor dia e horário, é só clicar no botão de WhatsApp abaixo! ✨';
  }
  if (q.includes('prepar') || q.includes('antes') || q.includes('cuidado') || q.includes('pós')) {
    return 'Para uma marquinha impecável:\n• Antes: esfolie a pele 24h a 48h antes, beba bastante água e venha no dia com a pele limpa (sem cremes, óleos ou perfume).\n• Depois: prefira banho morno/frio, evite bucha na primeira semana e hidrate a pele todos os dias para prolongar o dourado! ☀️';
  }
  if (q.includes('onde') || q.includes('endereço') || q.includes('local') || q.includes('fica')) {
    return `O Bronze da Jú fica na ${BRONZE_JU_INFO.fullAddress}. Para confirmar horário ou tirar qualquer outra dúvida, chame no WhatsApp ${BRONZE_JU_INFO.whatsappDisplay}! 📍`;
  }
  return `No Bronze da Jú oferecemos Bronze Natural no Sol (R$ 80), Masculino (R$ 100), Cabine em 20 min sem Banho de Lua (R$ 120) e Cabine com Banho de Lua (R$ 150). Passamos cartão (com acréscimos). Se quiser já garantir seu horário, chame a Jú no WhatsApp ${BRONZE_JU_INFO.whatsappDisplay}! ☀️`;
}

export default function BronzeJuChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: INITIAL_ASSISTANT_MESSAGE },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [suggestedProcedure, setSuggestedProcedure] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = useCallback(async (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    }

    const currentHistory = messagesRef.current
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: currentHistory,
          niche: 'bronzeju',
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        qualification?: {
          shouldOfferDiagnostic?: boolean;
          gargalos?: string[];
          detalhes?: string;
        };
      };

      if (!response.ok || !data.reply) {
        const fallback = getSmartFallbackReply(text);
        setMessages((prev) => [...prev, { role: 'assistant', content: fallback }]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply! }]);
        if (data.qualification?.gargalos && data.qualification.gargalos.length > 0) {
          setSuggestedProcedure(data.qualification.gargalos[0]);
        }
      }
    } catch {
      const fallback = getSmartFallbackReply(text);
      setMessages((prev) => [...prev, { role: 'assistant', content: fallback }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const custom = event as CustomEvent<OpenBronzeChatDetail>;
      setIsOpen(true);
      const prefilledQuestion = custom.detail?.question;
      if (prefilledQuestion) {
        setTimeout(() => {
          sendMessage(prefilledQuestion);
        }, 180);
      }
    };

    window.addEventListener('open-bronzeju-chat', handleOpenEvent);
    return () => window.removeEventListener('open-bronzeju-chat', handleOpenEvent);
  }, [sendMessage]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setTimeout(() => openButtonRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) return;

    const instance = new SpeechRecognitionCtor();
    instance.continuous = false;
    instance.interimResults = false;
    instance.lang = 'pt-BR';

    instance.onresult = (event: SpeechRecognitionEventLike) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
      setTimeout(() => {
        sendMessage(transcript);
      }, 300);
    };
    instance.onerror = () => setIsListening(false);
    instance.onend = () => setIsListening(false);

    recognitionRef.current = instance;
  }, [sendMessage]);

  const toggleVoice = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch {
        setIsListening(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      sendMessage(input);
    }
  };

  const bookingWhatsappUrl = buildBronzeJuWhatsappUrl(
    suggestedProcedure
      ? `Olá Jú! Conversei com a Sol (Assistente Virtual) no site do Bronze da Jú e gostaria de agendar: ${suggestedProcedure}. Quais horários você tem disponíveis?`
      : 'Olá Jú! Vim pelo site do Bronze da Jú após conversar com a Assistente Virtual e gostaria de saber os horários disponíveis para agendar meu bronze!'
  );

  return (
    <>
      {!isOpen && (
        <div
          className="bronzeju-floating-chat-launcher"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.25rem',
            zIndex: 90,
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
          }}
        >
          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir Assistente Virtual Especialista do Bronze da Jú"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.7rem',
              padding: '0.85rem 1.35rem',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #F2B705 0%, #D99B00 100%)',
              color: '#061124',
              fontWeight: 800,
              fontSize: '0.92rem',
              cursor: 'pointer',
              boxShadow: '0 14px 36px rgba(6, 17, 36, 0.45), 0 0 0 2px rgba(255, 253, 249, 0.25)',
              border: '1px solid #FFE285',
              minHeight: '52px',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: '#061124',
                color: '#F2B705',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.95rem',
                flexShrink: 0,
              }}
            >
              ☀
            </span>
            <span>Dúvidas? Fale com a Sol (IA)</span>
          </button>
        </div>
      )}

      {isOpen && (
        <aside
          role="dialog"
          aria-label="Assistente Virtual Especialista do Bronze da Jú"
          style={{
            position: 'fixed',
            bottom: '1.25rem',
            right: '1.25rem',
            width: 'min(410px, calc(100vw - 1.5rem))',
            height: 'min(620px, calc(100vh - 2.5rem))',
            backgroundColor: '#07142B',
            borderRadius: '20px',
            border: '1px solid rgba(242, 183, 5, 0.45)',
            boxShadow: '0 24px 64px rgba(3, 9, 20, 0.72)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 100,
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '1rem 1.2rem',
              background: 'linear-gradient(135deg, #0A1C3B 0%, #061124 100%)',
              borderBottom: '1px solid rgba(242, 183, 5, 0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F2B705, #D9822B)',
                  color: '#061124',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                ☀
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#FAF6EE', lineHeight: 1.2 }}>
                  Sol • Especialista Bronze da Jú
                </div>
                <div style={{ fontSize: '0.75rem', color: '#F2B705', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '2px' }}>
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: '#34D399',
                      display: 'inline-block',
                    }}
                  />
                  Online agora • Procedimentos, Valores & Cuidados
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar assistente virtual"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#FAF6EE',
                fontSize: '1.1rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              backgroundColor: '#061124',
            }}
          >
            {messages.map((msg, index) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={`${msg.role}-${index}`}
                  style={{
                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    padding: '0.8rem 1rem',
                    borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    backgroundColor: isUser ? '#F2B705' : '#0E2244',
                    color: isUser ? '#061124' : '#F8F4EC',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    fontWeight: isUser ? 600 : 400,
                    whiteSpace: 'pre-line',
                    border: isUser ? 'none' : '1px solid rgba(242, 183, 5, 0.2)',
                  }}
                >
                  {msg.content}
                </div>
              );
            })}

            {isLoading && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '0.75rem 1rem',
                  borderRadius: '14px',
                  backgroundColor: '#0E2244',
                  color: '#F2B705',
                  fontSize: '0.85rem',
                  border: '1px solid rgba(242, 183, 5, 0.2)',
                }}
              >
                Sol está digitando...
              </div>
            )}

            {/* Quick question chips on start */}
            {messages.length <= 2 && !isLoading && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.25rem' }}>
                {ASSISTANT_QUICK_QUESTIONS.slice(0, 4).map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    style={{
                      padding: '0.45rem 0.75rem',
                      borderRadius: '9999px',
                      backgroundColor: 'rgba(242, 183, 5, 0.12)',
                      color: '#FFE285',
                      border: '1px solid rgba(242, 183, 5, 0.32)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Direct WhatsApp Conversion Strip */}
          <div
            style={{
              padding: '0.55rem 0.9rem',
              backgroundColor: '#0A1C3B',
              borderTop: '1px solid rgba(242, 183, 5, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <span style={{ fontSize: '0.75rem', color: '#D7DFEE' }}>
              Pronta para garantir sua marquinha?
            </span>
            <a
              href={bookingWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '9999px',
                backgroundColor: '#16A34A',
                color: '#FFFFFF',
                fontSize: '0.76rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                textDecoration: 'none',
              }}
            >
              Agendar no WhatsApp ↗
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              padding: '0.75rem',
              backgroundColor: '#07142B',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              gap: '0.5rem',
              alignItems: 'center',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre preços, cabine, Banho de Lua..."
              disabled={isLoading}
              aria-label="Digite sua dúvida para a assistente do Bronze da Jú"
              style={{
                flex: 1,
                padding: '0.72rem 0.9rem',
                borderRadius: '12px',
                backgroundColor: '#0E2244',
                color: '#FAF6EE',
                fontSize: '0.88rem',
                border: '1px solid rgba(242, 183, 5, 0.25)',
                outline: 'none',
              }}
            />

            {recognitionRef.current && (
              <button
                type="button"
                onClick={toggleVoice}
                aria-label={isListening ? 'Parar gravação de voz' : 'Falar por voz'}
                title={isListening ? 'Ouvindo...' : 'Falar por voz'}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: isListening ? '#DC2626' : '#0E2244',
                  color: '#FAF6EE',
                  border: '1px solid rgba(242, 183, 5, 0.25)',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  flexShrink: 0,
                }}
              >
                🎤
              </button>
            )}

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Enviar pergunta"
              style={{
                padding: '0 1rem',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: '#F2B705',
                color: '#061124',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              Enviar
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
