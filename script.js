// =====================================================
// NOVABANK SMART DIGITAL BANKING
// FRONTEND DEMO - LOCAL STORAGE
// =====================================================

// ================= LOADER =================

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 900);
});

// ================= ELEMENTS =================

const authOverlay = document.getElementById("authOverlay");

const loginBox = document.getElementById("loginBox");

const signupBox = document.getElementById("signupBox");

const loginForm = document.getElementById("loginForm");

const signupForm = document.getElementById("signupForm");

const transferModal = document.getElementById("transferModal");

// ================= AUTH FUNCTIONS =================

// Login screen

function showLogin() {
  loginBox.classList.remove("hidden");

  signupBox.classList.add("hidden");
}

// Signup screen

function showSignup() {
  loginBox.classList.add("hidden");

  signupBox.classList.remove("hidden");
}

// Password show/hide

function togglePassword(id, button) {
  const input = document.getElementById(id);

  if (input.type === "password") {
    input.type = "text";

    button.textContent = "◉";
  } else {
    input.type = "password";

    button.textContent = "◌";
  }
}

// ================= CREATE ACCOUNT =================

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("signupName").value.trim();

  const email = document
    .getElementById("signupEmail")
    .value.trim()
    .toLowerCase();

  const password = document.getElementById("signupPassword").value;

  const confirmPassword = document.getElementById("confirmPassword").value;

  // Password check

  if (password.length < 6) {
    showToast("Password must contain at least 6 characters");

    return;
  }

  // Confirm password

  if (password !== confirmPassword) {
    showToast("Passwords do not match");

    return;
  }

  // Check existing account

  const existingUser = JSON.parse(localStorage.getItem("novaUser"));

  if (existingUser && existingUser.email === email) {
    showToast("Account already exists. Please login.");

    showLogin();

    return;
  }

  // Create user

  const user = {
    name: name,

    email: email,

    password: password,

    balance: 84560,

    income: 45000,

    expense: 18420,

    transactions: [
      {
        title: "Amazon Shopping",
        amount: -1299,
        date: "Today • 10:42 AM",
        icon: "A",
      },

      {
        title: "College Fees",
        amount: -5000,
        date: "Yesterday • 02:15 PM",
        icon: "C",
      },

      {
        title: "Monthly Allowance",
        amount: 15000,
        date: "12 Aug • 09:30 AM",
        icon: "₹",
      },

      {
        title: "Food & Restaurant",
        amount: -680,
        date: "11 Aug • 08:20 PM",
        icon: "F",
      },

      {
        title: "Mobile Recharge",
        amount: -799,
        date: "10 Aug • 11:05 AM",
        icon: "R",
      },
    ],
  };

  localStorage.setItem("novaUser", JSON.stringify(user));

  showToast("Account created successfully!");

  signupForm.reset();

  setTimeout(() => {
    showLogin();

    document.getElementById("loginEmail").value = email;
  }, 1000);
});

// ================= LOGIN =================

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document
    .getElementById("loginEmail")
    .value.trim()
    .toLowerCase();

  const password = document.getElementById("loginPassword").value;

  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (!user) {
    showToast("No account found. Please Sign Up first.");

    setTimeout(() => {
      showSignup();
    }, 900);

    return;
  }

  if (email !== user.email || password !== user.password) {
    showToast("Incorrect email or password");

    return;
  }

  // Login successful

  localStorage.setItem("novaLoggedIn", "true");

  authOverlay.style.display = "none";

  loginForm.reset();

  loadUserData();

  showToast("Login successful! Welcome to NovaBank 🎉");
});

// ================= AUTO LOGIN =================

window.addEventListener("DOMContentLoaded", () => {
  const loggedIn = localStorage.getItem("novaLoggedIn");

  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (loggedIn === "true" && user) {
    authOverlay.style.display = "none";

    loadUserData();
  } else {
    authOverlay.style.display = "flex";
  }
});

// ================= LOAD USER DATA =================

function loadUserData() {
  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (!user) return;

  // Name

  document.getElementById("userName").textContent = user.name;

  document.getElementById("welcomeName").textContent = user.name.split(" ")[0];

  // Card holder

  document.getElementById("cardHolder").textContent = user.name.toUpperCase();

  document.getElementById("cardHolder2").textContent = user.name.toUpperCase();

  // Balance

  updateBalanceUI();

  // Transactions

  renderTransactions();
}

// ================= BALANCE =================

let balanceVisible = true;

function updateBalanceUI() {
  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (!user) return;

  const balance = document.getElementById("balance");

  const savingBalance = document.getElementById("savingBalance");

  if (balanceVisible) {
    balance.textContent = formatMoney(user.balance);

    savingBalance.textContent = formatMoney(user.balance);
  } else {
    balance.textContent = "₹ ••••••";

    savingBalance.textContent = "₹ ••••••";
  }

  document.getElementById("income").textContent = formatMoney(user.income);

  document.getElementById("expense").textContent = formatMoney(user.expense);

  document.getElementById("totalSpent").textContent = formatMoney(user.expense);
}

function toggleBalance() {
  balanceVisible = !balanceVisible;

  updateBalanceUI();
}

// ================= FORMAT MONEY =================

function formatMoney(amount) {
  return (
    "₹" +
    Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
    })
  );
}

// ================= TRANSFER MODAL =================

function openTransfer() {
  transferModal.classList.add("show");
}

function closeTransfer() {
  transferModal.classList.remove("show");
}

transferModal.addEventListener("click", function (e) {
  if (e.target === transferModal) {
    closeTransfer();
  }
});

// ================= TRANSFER =================

document
  .getElementById("transferForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const recipient = document.getElementById("recipient").value.trim();

    const amount = Number(document.getElementById("transferAmount").value);

    const note = document.getElementById("transferNote").value.trim();

    const user = JSON.parse(localStorage.getItem("novaUser"));

    if (!user) {
      showToast("Please login first");

      return;
    }

    if (amount <= 0) {
      showToast("Enter a valid amount");

      return;
    }

    if (amount > user.balance) {
      showToast("Insufficient demo balance");

      return;
    }

    // Deduct balance

    user.balance -= amount;

    user.expense += amount;

    // Add transaction

    user.transactions.unshift({
      title: "Transfer to " + recipient,

      amount: -amount,

      date: "Just now",

      icon: "↗",
    });

    // Save

    localStorage.setItem("novaUser", JSON.stringify(user));

    // Update UI

    updateBalanceUI();

    renderTransactions();

    closeTransfer();

    document.getElementById("transferForm").reset();

    showToast(formatMoney(amount) + " sent to " + recipient + " successfully!");
  });

// ================= ADD MONEY =================

function addMoney() {
  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (!user) return;

  const amount = Number(prompt("Enter demo amount to add:"));

  if (!amount || amount <= 0) {
    showToast("Invalid amount");

    return;
  }

  user.balance += amount;

  user.income += amount;

  user.transactions.unshift({
    title: "Money Added",

    amount: amount,

    date: "Just now",

    icon: "+",
  });

  localStorage.setItem("novaUser", JSON.stringify(user));

  updateBalanceUI();

  renderTransactions();

  showToast(formatMoney(amount) + " added to your account");
}

// ================= TRANSACTIONS =================

function renderTransactions() {
  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (!user) return;

  const list = document.getElementById("transactionList");

  list.innerHTML = "";

  user.transactions.slice(0, 10).forEach((transaction) => {
    const div = document.createElement("div");

    div.className = "transaction";

    const amount = transaction.amount;

    const amountClass = amount < 0 ? "negative-amount" : "positive-amount";

    const amountText =
      amount < 0
        ? "- " + formatMoney(Math.abs(amount))
        : "+ " + formatMoney(amount);

    div.innerHTML = `

                <div class="transaction-icon">
                    ${transaction.icon}
                </div>

                <div class="transaction-info">

                    <strong>
                        ${transaction.title}
                    </strong>

                    <small>
                        ${transaction.date}
                    </small>

                </div>

                <div class="${amountClass}">
                    ${amountText}
                </div>

            `;

    list.appendChild(div);
  });
}

// ================= SEARCH =================

document.getElementById("searchInput").addEventListener("input", function () {
  const search = this.value.toLowerCase();

  document.querySelectorAll(".transaction").forEach((transaction) => {
    const text = transaction.textContent.toLowerCase();

    transaction.style.display = text.includes(search) ? "flex" : "none";
  });
});

// ================= SHOW ALL =================

function showAllTransactions() {
  document.querySelectorAll(".transaction").forEach((transaction) => {
    transaction.style.display = "flex";
  });

  document.getElementById("searchInput").value = "";

  showToast("All transactions displayed");
}

// ================= THEME =================

const themeBtn = document.getElementById("themeBtn");

function setTheme() {
  const dark = localStorage.getItem("novaDarkMode");

  if (dark === "true") {
    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";
  }
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");

  localStorage.setItem("novaDarkMode", dark);

  themeBtn.textContent = dark ? "☀️" : "🌙";
});

setTheme();

// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");

const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("open");
  });
});

// ================= NOTIFICATION =================

document.getElementById("notificationBtn").addEventListener("click", () => {
  showToast("You have 3 new notifications 🔔");
});

// ================= PERIOD =================

document.getElementById("periodSelect").addEventListener("change", function () {
  showToast("Analytics changed to " + this.value);
});

// ================= STATEMENT =================

function downloadStatement() {
  const user = JSON.parse(localStorage.getItem("novaUser"));

  if (!user) return;

  let statement = "NOVABANK DEMO STATEMENT\n";

  statement += "============================\n\n";

  statement += "Customer: " + user.name + "\n";

  statement += "Email: " + user.email + "\n\n";

  statement += "Balance: " + formatMoney(user.balance) + "\n\n";

  statement += "TRANSACTIONS\n";

  statement += "----------------------------\n";

  user.transactions.forEach((t) => {
    statement +=
      t.title +
      " | " +
      (t.amount >= 0 ? "+" : "-") +
      formatMoney(Math.abs(t.amount)) +
      " | " +
      t.date +
      "\n";
  });

  const blob = new Blob([statement], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;

  a.download = "NovaBank-Statement.txt";

  a.click();

  URL.revokeObjectURL(url);

  showToast("Statement generated successfully");
}

// ================= TOAST =================

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.querySelector("p").textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ================= LOGOUT =================

function logoutUser() {
  localStorage.removeItem("novaLoggedIn");

  authOverlay.style.display = "flex";

  showLogin();

  showToast("You have been logged out");
}

// ================= CLOSE AUTH =================

// Login popup ko close karke dashboard dikhane ki permission
// sirf tab denge jab user pehle se logged in ho.

document.getElementById("authClose").addEventListener("click", function () {
  const loggedIn = localStorage.getItem("novaLoggedIn");

  if (loggedIn === "true") {
    authOverlay.style.display = "none";
  } else {
    showToast("Please login to continue");
  }
});
