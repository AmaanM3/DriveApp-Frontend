import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./AiAssistant.module.css";

function AiAssistant() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);

    function handleSubmit(event) {
        event.preventDefault();

        if (!question.trim()) {
            return;
        }

        setMessages([
            ...messages,
            {
                role: "student",
                text: question
            }
        ]);

        setQuestion("");
    }

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.aiAssistant}>
                <h1>AI-køreassistent</h1>
                <p>Stil spørgsmål om kørsel og trafikregler</p>

                <section className={styles.aiConversation}>
                    <h2>DriveApp-assistent</h2>

                    <div className={styles.aiMessages}>
                        {messages.length === 0 && (
                            <p className={styles.aiEmpty}>
                                Start samtalen ved at stille et spørgsmål.
                            </p>
                        )}

                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`${styles.aiMessage} ${styles[message.role]}`}
                            >
                                {message.text}
                            </div>
                        ))}
                    </div>

                    <form
                        className={styles.aiForm}
                        onSubmit={handleSubmit}
                    >
                        <input
                            type="text"
                            placeholder="Stil et spørgsmål om kørsel..."
                            aria-label="Spørgsmål til AI-assistenten"
                            value={question}
                            onChange={event => setQuestion(event.target.value)}
                        />

                        <button
                            type="submit"
                            disabled={!question.trim()}
                        >
                            Send
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default AiAssistant;