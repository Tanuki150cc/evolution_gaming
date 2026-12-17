
/* =====================================
   NOVA AI - LOCAL INTELLIGENCE ENGINE
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("aiForm");
    const input = document.getElementById("aiInput");
    const messages = document.getElementById("aiMessages");
    const sendButton = document.getElementById("aiSend");

    const newChatButton = document.getElementById("aiNewChat");
    const clearButton = document.getElementById("aiClear");
    const suggestions = document.getElementById("aiSuggestions");

    if (!form || !input || !messages) return;

    let isThinking = false;
    let messageHistory = [];

    // ==============================
    // INITIAL MESSAGE
    // ==============================

    const welcomeMessage = [
        "Bonjour, utilisateur ! 👋",
        "Je suis NOVA AI, ton assistant numérique.",
        "Comment puis-je t'aider aujourd'hui ?"
    ];

    function createWelcome() {
        messages.innerHTML = "";

        const date = document.createElement("div");
        date.className = "ai-date";

        const line1 = document.createElement("span");
        const line2 = document.createElement("span");

        date.append(line1, document.createTextNode("NEW SESSION"), line2);
        messages.appendChild(date);

        addMessage("assistant", welcomeMessage);

        messageHistory = [];
    }

    // ==============================
    // MESSAGE CREATION
    // ==============================

    function addMessage(type, content) {

        const wrapper = document.createElement("div");

        wrapper.className =
            type === "user"
                ? "ai-message user-message"
                : "ai-message assistant-message";

        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = type === "user" ? "U" : "N";

        const messageContent = document.createElement("div");
        messageContent.className = "message-content";

        const author = document.createElement("div");
        author.className = "message-author";

        const authorName = document.createTextNode(
            type === "user" ? "YOU" : "NOVA AI"
        );

        const time = document.createElement("span");
        time.textContent = new Date().toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit"
        });

        author.append(authorName, time);

        const bubble = document.createElement("div");
        bubble.className = "message-bubble";

        const paragraphs = Array.isArray(content)
            ? content
            : String(content).split("\n");

        paragraphs.forEach(text => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            bubble.appendChild(paragraph);
        });

        messageContent.append(author, bubble);

        if (type === "user") {
            wrapper.append(messageContent);
        } else {
            wrapper.append(avatar, messageContent);
        }

        messages.appendChild(wrapper);

        messages.scrollTop = messages.scrollHeight;

        return wrapper;
    }

    // ==============================
    // TYPING ANIMATION
    // ==============================

    function showTyping() {

        const wrapper = document.createElement("div");

        wrapper.className = "ai-message assistant-message";
        wrapper.id = "aiTypingIndicator";

        wrapper.innerHTML = `
            <div class="message-avatar">N</div>
            <div class="message-content">
                <div class="message-author">
                    NOVA AI <span>THINKING...</span>
                </div>
                <div class="message-bubble ai-typing">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        messages.appendChild(wrapper);
        messages.scrollTop = messages.scrollHeight;
    }

    function hideTyping() {
        document.getElementById("aiTypingIndicator")?.remove();
    }

    // ==============================
    // NOVA RESPONSE ENGINE
    // ==============================

    function generateResponse(message) {

        const text = message.toLowerCase().trim();

        // COMMANDS

        if (text === "/help") {
            return [
                "NOVA COMMAND CENTER",
                "/help — Afficher les commandes.",
                "/about — Présenter NOVA.",
                "/time — Afficher l'heure.",
                "/date — Afficher la date.",
                "/clear — Effacer la conversation.",
                "/status — Vérifier le système.",
                "/joke — Une petite blague.",
                "/creator — Informations sur NOVA.",
                "/terminal - Info terminal"
            ];
        }

        if (text === "/about") {
            return [
                "NOVA est un univers gaming futuriste.",
                "Il combine design numérique, technologie web et interactions.",
                "Bienvenue dans la nouvelle génération."
            ];
        }

        if (text === "/time") {
            return [
                "Heure actuelle : " +
                new Date().toLocaleTimeString("fr-FR")
            ];
        }

        if (text === "/date") {
            return [
                "Date actuelle : " +
                new Date().toLocaleDateString("fr-FR")
            ];
        }

        if (text === "/status") {
            return [
                "NOVA SYSTEM STATUS",
                "Interface : ONLINE",
                "Assistant local : ACTIVE",
                "Conversation : ACTIVE",
                "Connexion API externe : NON CONFIGURÉE"
            ];
        }

        if (text === "/creator") {
            return [
                "Je suis NOVA AI.",
                "Un assistant virtuel intégré au site NOVA 2.0.",
                "Mon moteur actuel fonctionne localement avec des réponses prédéfinies."
            ];
        }

        if (text === "/joke") {
            const jokes = [
                "Pourquoi les développeurs aiment-ils le mode sombre ? Parce que la lumière attire les bugs ! 😎",
                "Il y a 10 types de personnes : celles qui comprennent le binaire et les autres.",
                "Mon processeur voulait prendre des vacances... mais il était déjà en mode veille ! 😂"
            ];

            return [jokes[Math.floor(Math.random() * jokes.length)]];
        }

if (text === "/terminal") {
            const terminal = [
                "le nova terminal n'est pas en état de fonctionner."
            ];

            return [terminal[Math.floor(Math.random() * terminal.length)]];
        }

        if (text === "/clear") {
            createWelcome();
            return null;
        }

        // GREETINGS

        if (
            /\b(bonjour|salut|hello|coucou|hey|bonsoir)\b/.test(text)
        ) {
            return [
                "Salut ! 👋",
                "Content de te retrouver dans l'univers NOVA.",
                "Que puis-je faire pour toi ?"
            ];
        }

        if (
            /\b(merci|thanks|thank you)\b/.test(text)
        ) {
            return [
                "Avec plaisir ! 💚",
                "NOVA est toujours prêt à t'aider."
            ];
        }

        if (
            /\b(qui es-tu|tu es qui|ton nom|présente toi)\b/.test(text)
        ) {
            return [
                "Je suis NOVA AI, ton assistant virtuel.",
                "Je suis conçu pour accompagner les visiteurs dans l'univers NOVA."
            ];
        }

        // NOVA

        if (
            text.includes("nova") &&
            (
                text.includes("univers") ||
                text.includes("présente") ||
                text.includes("c'est quoi")
            )
        ) {
            return [
                "Bienvenue dans l'univers NOVA ! 🚀",
                "NOVA est une expérience gaming futuriste qui rassemble design, technologie et créativité.",
                "Explore les fonctionnalités, découvre l'arcade et teste tes réflexes !"
            ];
        }

        // WEBSITE

        if (
            text.includes("site web") ||
            text.includes("html") ||
            text.includes("css") ||
            text.includes("javascript") ||
            text.includes("développe")
        ) {
            return [
                "Je peux t'aider à réfléchir à ton projet web ! 💻",
                "HTML permet de structurer une page.",
                "CSS gère son apparence et ses animations.",
                "JavaScript ajoute les interactions.",
                "Décris-moi le problème ou la fonctionnalité que tu souhaites créer."
            ];
        }

        // GAMING

        if (
            text.includes("jeu") ||
            text.includes("gaming") ||
            text.includes("jouer") ||
            text.includes("arcade")
        ) {
            return [
                "Bienvenue dans la NOVA ARCADE ! 🎮",
                "Tu peux commencer par le Reaction Test dans la section MINI-JEU.",
                "Bats ton record et améliore tes réflexes !"
            ];
        }

        // FEATURES

        if (
            text.includes("fonctionnalité") ||
            text.includes("fonction") ||
            text.includes("possibilité")
        ) {
            return [
                "Voici les fonctionnalités principales de NOVA :",
                "◈ Une interface gaming futuriste.",
                "⚡ Des animations interactives.",
                "⌘ Un terminal de commandes.",
                "🎮 Un mini-jeu de réflexes.",
                "🤖 Un assistant NOVA AI."
            ];
        }

        // HELP

        if (
            text.includes("aide") ||
            text.includes("help")
        ) {
            return [
                "Je suis là pour t'aider !",
                "Tu peux me poser des questions sur NOVA, le développement web et les fonctionnalités du site.",
                "Tape /help pour découvrir mes commandes."
            ];
        }

        // UNKNOWN QUESTION

        return [
            "Intéressant ! 🤖",
            "Je suis encore dans ma version locale et je ne connais pas encore la réponse à cette question.",
            "Essaie de reformuler ton message ou utilise /help pour découvrir mes commandes."
        ];
    }

    // ==============================
    // SEND MESSAGE
    // ==============================

    async function sendMessage(message) {

        if (isThinking) return;

        message = message.trim();

        if (!message) return;

        addMessage("user", message);

        messageHistory.push({
            role: "user",
            content: message
        });

        input.value = "";

        if (message.toLowerCase() === "/clear") {
            createWelcome();
            return;
        }

        isThinking = true;
        sendButton.disabled = true;

        showTyping();

        // Simulated thinking delay

        await new Promise(resolve => setTimeout(resolve, 750));

        hideTyping();

        const response = generateResponse(message);

        if (response) {
            addMessage("assistant", response);

            messageHistory.push({
                role: "assistant",
                content: response.join("\n")
            });
        }

        isThinking = false;
        sendButton.disabled = false;

        input.focus();
    }

    // ==============================
    // FORM EVENTS
    // ==============================

    form.addEventListener("submit", event => {

        event.preventDefault();

        sendMessage(input.value);

    });

    // ==============================
    // QUICK SUGGESTIONS
    // ==============================

    suggestions?.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", () => {

            const prompt = button.dataset.prompt;

            if (prompt) {
                sendMessage(prompt);
            }

        });

    });

    // ==============================
    // NEW CONVERSATION
    // ==============================

    newChatButton?.addEventListener("click", () => {

        if (isThinking) return;

        createWelcome();

        input.value = "";
        input.focus();

    });

    // ==============================
    // CLEAR CHAT
    // ==============================

    clearButton?.addEventListener("click", () => {

        if (isThinking) return;

        createWelcome();

    });

    // INITIALIZE
    createWelcome();

    console.log(
        "%c NOVA AI INITIALIZED ",
        "background:#00ff88;color:#050907;font-weight:bold;padding:10px;"
    );

});
