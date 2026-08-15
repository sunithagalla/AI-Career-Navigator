function startNavigator() {

    const name = prompt("Enter your name:");

    if (!name) {
        return;
    }

    const interest = prompt(
        "What are you interested in?\n\n" +
        "1. Artificial Intelligence\n" +
        "2. Web Development\n" +
        "3. Data Science\n" +
        "4. Cyber Security"
    );

    let career = "";
    let skills = "";

    if (interest === "1") {
        career = "AI / ML Engineer";
        skills = "Python, Machine Learning, Deep Learning, SQL";
    }
    else if (interest === "2") {
        career = "Full Stack Developer";
        skills = "HTML, CSS, JavaScript, React, Node.js";
    }
    else if (interest === "3") {
        career = "Data Scientist";
        skills = "Python, SQL, Statistics, Pandas, Machine Learning";
    }
    else if (interest === "4") {
        career = "Cyber Security Analyst";
        skills = "Networking, Linux, Cyber Security, Python";
    }
    else {
        career = "Software Developer";
        skills = "Python, JavaScript, SQL, Problem Solving";
    }

    alert(
        "Hello " + name + "! 👋\n\n" +
        "🎯 Recommended Career:\n" +
        career + "\n\n" +
        "📚 Skills to Learn:\n" +
        skills + "\n\n" +
        "🚀 Keep learning and building projects!"
    );
}


function learnMore() {

    alert(
        "AI Career Navigator helps students:\n\n" +
        "🎯 Find suitable careers\n" +
        "📚 Learn required skills\n" +
        "💡 Find project ideas\n" +
        "🎤 Prepare for interviews"
    );

}
function analyzeCareer() {

    const name = document.getElementById("studentName").value;
    const education = document.getElementById("education").value;
    const skills = document.getElementById("skills").value;
    const interest = document.getElementById("interest").value;
    const goal = document.getElementById("goal").value;

    if (!name || !education || !skills || !interest || !goal) {
        alert("Please fill all the details.");
        return;
    }

    let career = "";
    let roadmap = "";

    if (interest === "Artificial Intelligence") {
        career = "AI / ML Engineer";
        roadmap = "Python → Mathematics → Machine Learning → Deep Learning → AI Projects";
    }
    else if (interest === "Web Development") {
        career = "Full Stack Developer";
        roadmap = "HTML → CSS → JavaScript → React → Backend → Projects";
    }
    else if (interest === "Data Science") {
        career = "Data Scientist";
        roadmap = "Python → SQL → Statistics → Pandas → Machine Learning";
    }
    else if (interest === "Cyber Security") {
        career = "Cyber Security Analyst";
        roadmap = "Networking → Linux → Security Basics → Security Projects";
    }

    document.getElementById("result").innerHTML = `
        <div class="ai-card">

            <div class="ai-icon">🤖</div>

            <h2>Hello ${name}! 👋</h2>

            <p>Your career analysis is ready.</p>

            <div class="career-result">
                <span>🎯 RECOMMENDED CAREER</span>
                <strong>${career}</strong>
            </div>

            <br>

            <p><strong>🎓 Education:</strong> ${education}</p>

            <p><strong>💻 Your Skills:</strong> ${skills}</p>

            <p><strong>🎯 Career Goal:</strong> ${goal}</p>

            <div class="career-result">
                <span>📚 LEARNING ROADMAP</span>
                <strong>${roadmap}</strong>
            </div>

        </div>
    `;
}
function askAI() {

    const input = document.getElementById("userQuestion");
    const question = input.value.trim();

    if (question === "") {
        return;
    }

    const messages = document.getElementById("chatMessages");

    messages.innerHTML += `
        <div class="user-message">
            ${question}
        </div>
    `;

    let answer = "";
    const q = question.toLowerCase();

    if (q.includes("python")) {
        answer = "🐍 Python is very useful for AI, ML and Data Science. Start with Python basics, functions, NumPy and Pandas.";
    }
    else if (q.includes("ai") || q.includes("machine learning")) {
        answer = "🤖 Learn Python → Mathematics → Machine Learning → Deep Learning → AI Projects.";
    }
    else if (q.includes("web")) {
        answer = "🌐 Learn HTML → CSS → JavaScript → React → Backend → Database.";
    }
    else if (q.includes("resume")) {
        answer = "📄 Your resume should include skills, projects, education, internships and achievements.";
    }
    else if (q.includes("project")) {
        answer = "💡 You can build projects like AI Career Navigator, AI Study Assistant or Resume Analyzer.";
    }
    else {
        answer = "💡 Focus on your skills, interests and career goal. Building projects while learning will help you grow.";
    }

    setTimeout(function() {

        messages.innerHTML += `
            <div class="bot-message">
                ${answer}
            </div>
        `;

        messages.scrollTop = messages.scrollHeight;

    }, 500);

    input.value = "";
}