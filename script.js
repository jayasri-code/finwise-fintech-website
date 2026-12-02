
// ===================================
// 1. EMI CALCULATOR
// ===================================

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function () {
    const principal = Number(document.getElementById("loanAmount").value);
    const annualRate = Number(document.getElementById("interestRate").value);
    const years = Number(document.getElementById("loanYears").value);

    if (
        !Number.isFinite(principal) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(years) ||
        principal <= 0 ||
        annualRate < 0 ||
        years <= 0 ||
        years > 40
    ) {
        alert("Please enter valid loan details.");
        return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
        emi = principal / months;
    } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = principal * monthlyRate * factor / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    const formatCurrency = amount =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);

    document.getElementById("emiResult").textContent =
        formatCurrency(emi);

    document.getElementById("interestResult").textContent =
        formatCurrency(totalInterest);

    document.getElementById("totalResult").textContent =
        formatCurrency(totalPayment);
});

// ===================================
// 2. CHATBOT
// ===================================

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

chatToggle.addEventListener("click", () => {
    chatBox.classList.toggle("open");
});

chatClose.addEventListener("click", () => {
    chatBox.classList.remove("open");
});

function addMessage(message, className) {
    const messageElement = document.createElement("div");
    messageElement.className = className;
    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to FinWise. How can I help you with your finances?";
    }

    if (text.includes("emi")) {
        return "EMI means Equated Monthly Instalment. It is the fixed monthly amount you pay towards repaying a loan.";
    }

    if (text.includes("loan")) {
        return "A loan is money borrowed from a lender that you repay over time, usually with interest. Always compare the terms before borrowing.";
    }

    if (text.includes("interest")) {
        return "Interest is the cost of borrowing money or the return earned on savings. Check the rate and how it is calculated.";
    }

    if (text.includes("saving") || text.includes("save money")) {
        return "Try setting a monthly savings goal, tracking expenses and saving a fixed amount before spending.";
    }

    if (text.includes("budget")) {
        return "A budget helps you plan income and expenses. Start by listing your needs, wants and savings goals.";
    }

    if (text.includes("credit score")) {
        return "A credit score reflects your credit history. Paying bills and loan EMIs on time can help maintain a healthy credit profile.";
    }

    if (text.includes("thank")) {
        return "You're welcome! Keep making informed financial decisions.";
    }

    return "I can help with basic questions about EMI, loans, interest, savings, budgeting and credit scores. Try asking me about one of these topics!";
}

chatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (message === "") return;

    addMessage(message, "user-message");

    const reply = getBotReply(message);

    addMessage(reply, "bot-message");

    chatInput.value = "";
});
