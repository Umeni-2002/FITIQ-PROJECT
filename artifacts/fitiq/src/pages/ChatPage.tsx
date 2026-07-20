import React, { useState, useRef, useEffect } from 'react';
import { useSendChatMessage } from '@workspace/api-client-react';
import { ChatMessage, ExtractedContext, WorkoutSession } from '@workspace/api-client-react/src/generated/api.schemas';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkoutSessionDisplay } from '../components/WorkoutSessionDisplay';
import { Send, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const INITIAL_CONTEXT: ExtractedContext = { muscles: null, equipment: null, level: null, goal: null };

export function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: 'assistant',
    content: "Ready to work? Tell me what we're hitting today.",
    timestamp: new Date().toISOString()
  }]);
  
  const [input, setInput] = useState('');
  const [context, setContext] = useState<ExtractedContext>(INITIAL_CONTEXT);
  const [session, setSession] = useState<WorkoutSession | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sendChatMessage = useSendChatMessage();
  const { toast } = useToast();
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages, sendChatMessage.isPending, session]);
  
  const handleSend = () => {
    if (!input.trim() || sendChatMessage.isPending) return;
    
    const userMsg: ChatMessage = { role: 'user', content: input.trim(), timestamp: new Date().toISOString() };
    const currentHistory = [...messages];
    setMessages([...currentHistory, userMsg]);
    setInput('');
    setSession(null);
    
    sendChatMessage.mutate({
      data: {
        message: userMsg.content,
        history: currentHistory,
        context: context
      }
    }, {
      onSuccess: (data) => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toISOString()
        }]);
        setContext(data.updatedContext);
        if (data.session) {
          setSession(data.session);
        }
      },
      onError: (error) => {
        toast({ title: 'Connection failed', description: error.error, variant: 'destructive' });
        // Revert optimisic add
        setMessages(currentHistory);
        setInput(userMsg.content);
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-h-full">
      <div className="flex-1 overflow-y-auto pb-32 space-y-6 pr-1 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            const isUser = msg.role === 'user';
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-[20px] px-5 py-3.5 shadow-md ${
                  isUser 
                    ? 'bg-white text-black font-medium rounded-tr-sm' 
                    : 'bg-card border border-white/[0.08] text-white rounded-tl-sm'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
          
          {sendChatMessage.isPending && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-card border border-white/[0.08] px-5 py-4 rounded-[20px] rounded-tl-sm flex gap-1.5 items-center shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce"></span>
              </div>
            </motion.div>
          )}

          {session && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 w-full"
            >
              <WorkoutSessionDisplay session={session} />
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} className="h-4" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-background via-background/90 to-transparent pt-12 pointer-events-none">
        <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-card border border-white/[0.08] rounded-[24px] p-2 focus-within:border-white/20 transition-colors shadow-2xl pointer-events-auto">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What are we hitting?"
            className="flex-1 bg-transparent text-white placeholder-white/40 resize-none max-h-32 min-h-[44px] py-3 px-4 focus:outline-none custom-scrollbar"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || sendChatMessage.isPending}
            className="h-11 w-11 shrink-0 bg-white text-black rounded-full flex items-center justify-center hover:bg-white/90 disabled:opacity-50 disabled:hover:bg-white transition-all disabled:cursor-not-allowed"
          >
            {sendChatMessage.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 ml-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
