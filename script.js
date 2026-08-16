javascript
/* START WORLD */

function startWorld() {

    const intro =
        document.getElementById("intro");

    intro.style.opacity = "0";

    intro.style.transition = "1s";

    setTimeout(function () {

        intro.style.display = "none";

    }, 1000);

}


/* SMOOTH NAVIGATION */

function goTo(id) {

    document
        .getElementById(id)
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* CHOICE SYSTEM */

function choosePath(path) {

    const result =
        document.getElementById(
            "choiceResult"
        );


    if (path === "humanity") {

        result.innerHTML =
            "❤️ HUMANITY CHOSEN — CONNECTION SURVIVES.";

    }

    else {

        result.innerHTML =
            "🖤 ISOLATION CHOSEN — THE WORLD BECOMES SILENT.";

    }

}


/* MOUSE RED GLOW */

document.addEventListener(
    "mousemove",
    function (event) {

        const x = event.clientX;
        const y = event.clientY;

        document.body.style.background =
            `radial-gradient(
                400px at ${x}px ${y}px,
                #240008,
                #050505 70%
            )`;

    }
);
/* =========================
   WORLD AI
========================= */

function openAI() {

    const chat =
        document.getElementById("aiChat");

    chat.style.display = "flex";

}


function closeAI() {

    const chat =
        document.getElementById("aiChat");

    chat.style.display = "none";

}


function chatEnter(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

}


function sendMessage() {

    const input =
        document.getElementById("userMessage");

    const messages =
        document.getElementById("chatMessages");

    const text =
        input.value.trim();


    if (text === "") return;


    /* USER MESSAGE */

    const user =
        document.createElement("div");

    user.className =
        "user-message";

    user.innerText =
        text;

    messages.appendChild(user);


    input.value = "";


    /* TYPING */

    const typing =
        document.createElement("div");

    typing.className =
        "bot-message typing";

    typing.innerText =
        "● ● ●";

    messages.appendChild(typing);


    messages.scrollTop =
        messages.scrollHeight;


    setTimeout(function() {

        typing.remove();


        const bot =
            document.createElement("div");

        bot.className =
            "bot-message";

        bot.innerHTML =
            getAIReply(text);


        messages.appendChild(bot);


        messages.scrollTop =
            messages.scrollHeight;

    }, 900);

}


/* AI RESPONSES */

function getAIReply(message) {

    const msg =
        message.toLowerCase();


    if (
        msg.includes("hello") ||
        msg.includes("hi") ||
        msg.includes("hai")
    ) {

        return `
        🤖 Hello! 👋<br>
        Welcome to WORLD:00.
        `;

    }


    if (msg.includes("who are you")) {

        return `
        🤖 I am WORLD AI.<br>
        An experimental AI system inside
        this world.
        `;

    }


    if (msg.includes("game")) {

        return `
        🎮 Try the Neon Maze!<br>
        Collect 5 energy cores and
        reach the EXIT.
        `;

    }


    if (msg.includes("love")) {

        return `
        ❤️ Love is one of the memories
        that makes a world feel alive.
        `;

    }


    if (msg.includes("world")) {

        return `
        🌍 A world is more than a place.<br>
        It's made from memories,
        choices and people.
        `;

    }


    if (
        msg.includes("bye") ||
        msg.includes("goodbye")
    ) {

        return `
        🤖 Goodbye.<br>
        I'll be here when you return.
        `;

    }


    return `
        🤖 Interesting question.<br>
        I'm still learning about this
        world... 🌌
    `;

}