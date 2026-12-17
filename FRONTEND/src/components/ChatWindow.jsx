import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";

const CHAT_API_URL = "https://blue-whale-backend.onrender.com/api/chat";

const initialMessages = [
    {
        id: 1,
        sender: "curator",
        text: "Connection established.",
        time: "23:11",
    },
    {
        id: 2,
        sender: "curator",
        text: "Good evening, UNKNOWN_07.",
        time: "23:11",
    },
    {
        id: 3,
        sender: "curator",
        text: "You have entered the Blue Whale archive. This is a fictional simulation. Your assignments are part of the story, not instructions for real-world actions.",
        time: "23:12",
    },
    {
        id: 4,
        sender: "curator",
        text: "Shall we begin?",
        time: "23:12",
    },
];

export default function ChatWindow() {

    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);

    const messagesEndRef = useRef(null);

    // Scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages, typing]);

    // Format message time
    function getCurrentTime() {
        return new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    }

    // Send message to Gemini through our backend
    async function sendMessage(event) {

        event.preventDefault();

        const value = input.trim();

        if (!value || typing) return;

        const messageId = Date.now();

        const userMessage = {
            id: messageId,
            sender: "user",
            text: value,
            time: getCurrentTime(),
        };

        // Only send actual conversation turns to Gemini.
        // The four introductory messages remain frontend-only.
        const history = messages
            .filter(message => message.id > 4 && !message.failed)
            .map(message => ({
                role: message.sender === "user" ? "user" : "model",
                text: message.text,
            }));

        // Display the user's message immediately
        setMessages(previous => [
            ...previous,
            userMessage
        ]);

        setInput("");
        setTyping(true);

        try {

            const response = await fetch(CHAT_API_URL, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    message: value,
                    history,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.error || "Failed to receive a response."
                );
            }

            // Actual Gemini response
            const curatorMessage = {
                id: Date.now() + 1,
                sender: "curator",
                text: data.reply,
                time: getCurrentTime(),
            };

            setMessages(previous => [
                ...previous,
                curatorMessage
            ]);

        } catch (error) {

            console.error("Chat Error:", error);

            // Mark failed messages so they aren't included
            // in the next conversation history.
            setMessages(previous => [
                ...previous.map(message =>
                    message.id === messageId
                        ? { ...message, failed: true }
                        : message
                ),

                {
                    id: Date.now() + 1,
                    sender: "curator",
                    text: "The communication channel is unstable. Your message could not be delivered. Try again.",
                    time: getCurrentTime(),
                    failed: true,
                }
            ]);

        } finally {

            setTyping(false);

        }
    }

    return (
        <section className="chat-panel">

            <div className="chat-messages">

                <div className="date-divider">
                    <span>SESSION LOG // 07 NOV 2015</span>
                </div>

                <AnimatePresence initial={false}>

                    {messages.map(message => (

                        <motion.div
                            key={message.id}
                            className={`message-row ${message.sender}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                        >

                            <div className="message-content">

                                <div className="message-label">
                                    {message.sender === "curator"
                                        ? "CURATOR"
                                        : "UNKNOWN_07"}
                                </div>

                                <div className="message-bubble">
                                    {message.text}
                                </div>

                                <div className="message-time">
                                    {message.time}
                                </div>

                            </div>

                        </motion.div>

                    ))}

                </AnimatePresence>

                {typing && (
                    <div className="typing-indicator">
                        CURATOR IS TYPING{" "}
                        <span className="blink">...</span>
                    </div>
                )}

                <div ref={messagesEndRef} />

            </div>

            <form
                className="chat-input-area"
                onSubmit={sendMessage}
            >

                <input
                    value={input}
                    onChange={event => setInput(event.target.value)}
                    placeholder="Write a message..."
                    aria-label="Write a message"
                    maxLength={500}
                />

                <button
                    type="submit"
                    disabled={!input.trim() || typing}
                >
                    <Send size={17} />
                </button>

            </form>

        </section>
    );
}