// State Management
let transactions = [];
let budgets = {
    Food: 250,
    Travel: 150,
    Shopping: 0,
    Bills: 0,
    Subscriptions: 0,
    General: 100
};
let recurringBills = [];
let minSafeBalance = 2000;

let pendingDeleteId = null;
let lastDeletedTx = null;
let activeTypeFilter = "all";
let activeWalletFilter = "all";
let activeMonthFilter = "all";
let expandedTxId = null;

// Chart Instances
let categoryDonutChart = null;
let monthlyBarChart = null;
let spendingTrendChart = null;

const CATEGORY_ICONS = {
    Food: '🍔',
    Travel: '🚗',
    Shopping: '🛍️',
    Bills: '⚡',
    Subscriptions: '📺',
    Recoverable: '🤝',
    Salary: '💰',
    Investment: '📈',
    Transfer: '⇄',
    Adjustment: '⚖️',
    General: '📦'
};

const QUICK_MERCHANT_PRESETS = {
    expense: [
        { label: "Lunch 🍱", title: "Lunch", cat: "Food" },
        { label: "Coffee ☕", title: "Coffee & Snacks", cat: "Food" },
        { label: "Auto / Metro 🛺", title: "Auto / Metro", cat: "Travel" },
        { label: "Grocery 🛍️", title: "Groceries", cat: "Shopping" },
        { label: "Dinner 🍽️", title: "Dinner", cat: "Food" },
        { label: "Recharge 📱", title: "Mobile Recharge", cat: "Bills" }
    ],
    income: [
        { label: "From Parents 💰", title: "From Parents", cat: "Salary" },
        { label: "Freelance 💼", title: "Freelance Payout", cat: "Salary" },
        { label: "Cashback ↩️", title: "UPI Cashback", cat: "General" }
    ],
    lent: [
        { label: "Group Dinner 🍕", title: "Group Dinner Split", cat: "Food" },
        { label: "UPI Spot 🤝", title: "Sent to Friend", cat: "Recoverable" },
        { label: "Cab Split 🚕", title: "Cab Split", cat: "Travel" },
        { label: "Tickets 🎟️", title: "Movie / Event Tickets", cat: "Shopping" }
    ],
    transfer: [
        { label: "ATM Cash 💵", title: "ATM Cash Withdrawal", from: "UPI / Bank", to: "Cash" },
        { label: "Save Vault 🏦", title: "Move to Savings", from: "UPI / Bank", to: "Savings" },
        { label: "Cash Deposit 📱", title: "Cash Deposit to Bank", from: "Cash", to: "UPI / Bank" }
    ]
};

// DOM Elements
const composerModal = document.getElementById("composerModal");
const openQuickAddDesktop = document.getElementById("openQuickAddDesktop");
const openTransferBtn = document.getElementById("openTransferBtn");
const mobileFabAdd = document.getElementById("mobileFabAdd");
const closeComposerBtn = document.getElementById("closeComposerBtn");

const transactionForm = document.getElementById("transactionForm");
const formHeading = document.getElementById("formHeading");
const editTransactionId = document.getElementById("editTransactionId");
const addTransactionBtn = document.getElementById("addTransactionBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const flowTabs = document.querySelectorAll(".flow-tab");
const transactionType = document.getElementById("transactionType");
const transactionTitle = document.getElementById("transactionTitle");
const transactionAmount = document.getElementById("transactionAmount");
const transactionWallet = document.getElementById("transactionWallet");
const transactionToWallet = document.getElementById("transactionToWallet");
const transactionCategory = document.getElementById("transactionCategory");
const transactionDate = document.getElementById("transactionDate");
const transactionNote = document.getElementById("transactionNote");
const smartMerchantChips = document.getElementById("smartMerchantChips");

const splitShareBox = document.getElementById("splitShareBox");
const myShareAmount = document.getElementById("myShareAmount");
const splitShareSummary = document.getElementById("splitShareSummary");
const passThroughBox = document.getElementById("passThroughBox");
const txPassThrough = document.getElementById("txPassThrough");

const impactPill = document.getElementById("impactPill");
const previewWalletLabel = document.getElementById("previewWalletLabel");
const previewBeforeBal = document.getElementById("previewBeforeBal");
const previewAfterBal = document.getElementById("previewAfterBal");

const titleError = document.getElementById("titleError");
const amountError = document.getElementById("amountError");
const dateError = document.getElementById("dateError");

const walletFilterSelect = document.getElementById("walletFilterSelect");
const balWhole = document.getElementById("balWhole");
const balPaise = document.getElementById("balPaise");
const totalBalanceDisplay = document.getElementById("totalBalanceDisplay");
const safeFloorText = document.getElementById("safeFloorText");
const owedSummaryChip = document.getElementById("owedSummaryChip");
const owedChipAmount = document.getElementById("owedChipAmount");
const thisMonthSpendChip = document.getElementById("thisMonthSpendChip");

const safeSpendFooter = document.getElementById("safeSpendFooter");
const safeDailyAllowance = document.getElementById("safeDailyAllowance");
const safeDaysPill = document.getElementById("safeDaysPill");
const safeSpendBarFill = document.getElementById("safeSpendBarFill");

const actionStrip = document.getElementById("actionStrip");
const actionStripDot = document.getElementById("actionStripDot");
const actionStripTitle = document.getElementById("actionStripTitle");
const actionStripMeta = document.getElementById("actionStripMeta");
const actionStripBtn = document.getElementById("actionStripBtn");
const dueBillsNavBadge = document.getElementById("dueBillsNavBadge");

const filterMonthSelect = document.getElementById("filterMonthSelect");
const transactionList = document.getElementById("transactionList");
const searchBarDrawer = document.getElementById("searchBarDrawer");
const filterDrawer = document.getElementById("filterDrawer");
const toggleSearchBtn = document.getElementById("toggleSearchBtn");
const toggleFilterBtn = document.getElementById("toggleFilterBtn");
const searchTransactions = document.getElementById("searchTransactions");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const segButtons = document.querySelectorAll(".f-chip");
const filterCategory = document.getElementById("filterCategory");
const sortBy = document.getElementById("sortBy");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const analyticsMonthFilter = document.getElementById("analyticsMonthFilter");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const analyticsOwedTotal = document.getElementById("analyticsOwedTotal");
const analyticsSavingsRate = document.getElementById("analyticsSavingsRate");

// Bills & Splits Tab
const totalOwedHeader = document.getElementById("totalOwedHeader");
const owedCountTag = document.getElementById("owedCountTag");
const pendingSplitsContainer = document.getElementById("pendingSplitsContainer");
const recurringForm = document.getElementById("recurringForm");
const recurringListContainer = document.getElementById("recurringListContainer");
const recurringTotalMonthly = document.getElementById("recurringTotalMonthly");

// Reconcile & Backup Modals
const reconcileModal = document.getElementById("reconcileModal");
const reconcileForm = document.getElementById("reconcileForm");
const recSyncWallet = document.getElementById("recSyncWallet");
const recRecordedBal = document.getElementById("recRecordedBal");
const recActualBal = document.getElementById("recActualBal");
const recDiffPreview = document.getElementById("recDiffPreview");
const minSafeFloorInput = document.getElementById("minSafeFloorInput");
const backupModal = document.getElementById("backupModal");

// Budgets & Reports
const budgetForm = document.getElementById("budgetForm");
const budgetCategory = document.getElementById("budgetCategory");
const budgetLimit = document.getElementById("budgetLimit");
const budgetBarsList = document.getElementById("budgetBarsList");

const reportMonthSelector = document.getElementById("reportMonthSelector");
const repIncome = document.getElementById("repIncome");
const repExpense = document.getElementById("repExpense");
const repNet = document.getElementById("repNet");
const repTopCategory = document.getElementById("repTopCategory");
const repComparisonDetails = document.getElementById("repComparisonDetails");

// Modal & Toast
const confirmModal = document.getElementById("confirmModal");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");
const toastUndoBtn = document.getElementById("toastUndoBtn");

const navButtons = document.querySelectorAll(".nav-item, .dock-btn");
const tabViews = document.querySelectorAll(".tab-view");

// Helpers
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

function getCurrentMonthPrefix() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonthLabel(ym) {
    if (!ym || ym === "all") return "All Months";
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

function formatCurrency(num, compact = false) {
    const val = Number(num) || 0;
    const sign = val < 0 ? "−" : "";
    const abs = Math.abs(val);
    if (compact && abs >= 100000) {
        return `${sign}₹${(abs / 100000).toFixed(2)}L`;
    }
    if (compact) {
        return `${sign}₹${abs.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
    }
    return `${sign}₹${abs.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
}

let toastTimer = null;
function showToast(message, allowUndo = false) {
    toastMsg.textContent = message;
    toastUndoBtn.classList.toggle("hidden", !allowUndo);
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("visible");
    }, allowUndo ? 4500 : 2600);
}

function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[m]);
}

// Storage & Seamless Migration from v2–v7
function loadData() {
    try {
        const rawTx = localStorage.getItem("spendy_transactions_v6")
            || localStorage.getItem("spendy_transactions_v7")
            || localStorage.getItem("spendy_transactions_v5")
            || localStorage.getItem("spendy_transactions_v4")
            || localStorage.getItem("spendy_transactions_v3")
            || localStorage.getItem("spendy_transactions_v2");
        transactions = rawTx ? JSON.parse(rawTx) : [];
        transactions = transactions.map(t => ({
            ...t,
            wallet: t.wallet || "UPI / Bank"
        }));

        const rawBudgets = localStorage.getItem("spendy_budgets_v6")
            || localStorage.getItem("spendy_budgets_v7")
            || localStorage.getItem("spendy_budgets_v5")
            || localStorage.getItem("spendy_budgets_v4")
            || localStorage.getItem("spendy_budgets_v3")
            || localStorage.getItem("spendy_budgets_v2");
        if (rawBudgets) budgets = JSON.parse(rawBudgets);

        const rawRec = localStorage.getItem("spendy_recurring_v6")
            || localStorage.getItem("spendy_recurring_v7")
            || localStorage.getItem("spendy_recurring_v5")
            || localStorage.getItem("spendy_recurring_v4");
        recurringBills = rawRec ? JSON.parse(rawRec) : [
            { id: "rec_pg", title: "PG Rent", amount: 2500, dueDay: 5, category: "Bills", wallet: "UPI / Bank", passThrough: true, paidMonths: [] },
            { id: "rec_wifi", title: "Wi-Fi Broadband", amount: 599, dueDay: 12, category: "Bills", wallet: "UPI / Bank", passThrough: false, paidMonths: [] }
        ];

        const storedFloor = localStorage.getItem("spendy_safe_floor_v6")
            ?? localStorage.getItem("spendy_safe_floor_v7")
            ?? localStorage.getItem("spendy_safe_floor_v5")
            ?? localStorage.getItem("spendy_safe_floor_v4");
        if (storedFloor !== null) minSafeBalance = Number(storedFloor) || 0;
    } catch (err) {
        console.error("Load failed", err);
        transactions = [];
    }
}

function saveData() {
    localStorage.setItem("spendy_transactions_v6", JSON.stringify(transactions));
    localStorage.setItem("spendy_budgets_v6", JSON.stringify(budgets));
    localStorage.setItem("spendy_recurring_v6", JSON.stringify(recurringBills));
    localStorage.setItem("spendy_safe_floor_v6", String(minSafeBalance));
}

// Chronological Passbook & Recoverable Split Engine
function computePassbookState(txList) {
    const chronological = [...txList].sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return (a.createdAt || 0) - (b.createdAt || 0);
    });

    let totalRunning = 0;
    const walletRunning = {
        "UPI / Bank": 0,
        "Cash": 0,
        "Savings": 0
    };

    const trailMap = new Map();

    chronological.forEach((tx, index) => {
        const amt = Number(tx.amount) || 0;
        const srcWallet = tx.wallet || "UPI / Bank";
        if (walletRunning[srcWallet] === undefined) walletRunning[srcWallet] = 0;

        const prevTotal = totalRunning;
        const prevWallet = walletRunning[srcWallet];

        if (tx.type === "income" || tx.type === "settlement") {
            totalRunning += amt;
            walletRunning[srcWallet] += amt;
        } else if (tx.type === "expense" || tx.type === "lent") {
            totalRunning -= amt;
            walletRunning[srcWallet] -= amt;
        } else if (tx.type === "transfer") {
            const destWallet = tx.toWallet || "Cash";
            if (walletRunning[destWallet] === undefined) walletRunning[destWallet] = 0;
            walletRunning[srcWallet] -= amt;
            walletRunning[destWallet] += amt;
        }

        trailMap.set(tx.id, {
            prevTotal,
            afterTotal: totalRunning,
            prevWallet,
            afterWallet: walletRunning[srcWallet],
            chronoIndex: index
        });
    });

    return {
        trailMap,
        totalBalance: totalRunning,
        walletBalances: walletRunning
    };
}

// True discretionary pocket expense portion (ignores lent portions AND pass-through rent!)
function getPersonalExpensePortion(tx) {
    if (tx.passThrough) return 0;
    if (tx.type === "expense") return Number(tx.amount) || 0;
    if (tx.type === "lent") return Number(tx.myShare) || 0;
    return 0;
}

function getRecoverablePortion(tx) {
    if (tx.type !== "lent") return 0;
    const total = Number(tx.amount) || 0;
    const myShare = Number(tx.myShare) || 0;
    return Math.max(0, total - myShare);
}

// Init
function initApp() {
    loadData();
    const today = new Date().toISOString().split("T")[0];
    transactionDate.value = today;
    reportMonthSelector.value = today.slice(0, 7);

    setupNavigation();
    setupComposer();
    setupSmsParser();
    setupReconcileModal();
    setupBackupModal();
    setupEventListeners();
    refreshUI();
    registerPWA();
}

function switchTab(target) {
    navButtons.forEach(b => b.classList.toggle("active", b.dataset.tab === target));
    tabViews.forEach(v => v.classList.toggle("active", v.id === `tab-${target}`));

    if (target === "analytics") renderCharts();
    if (target === "budgets") renderBudgets();
    if (target === "recurring") renderBillsAndSplitsTab();
    if (target === "reports") renderMonthlyReport(reportMonthSelector.value);
}

function setupNavigation() {
    navButtons.forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    owedSummaryChip?.addEventListener("click", () => switchTab("recurring"));
    thisMonthSpendChip?.addEventListener("click", () => {
        analyticsMonthFilter.value = getCurrentMonthPrefix();
        switchTab("analytics");
    });
    document.getElementById("actionStripAllBtn")?.addEventListener("click", () => switchTab("recurring"));
}

// Populate Month Dropdowns Dynamically
function populateMonthDropdowns() {
    const monthsSet = new Set([getCurrentMonthPrefix()]);
    transactions.forEach(t => {
        if (t.date && t.date.length >= 7) monthsSet.add(t.date.slice(0, 7));
    });
    const sortedMonths = Array.from(monthsSet).sort().reverse();

    const prevPassbookMonth = filterMonthSelect.value || "all";
    filterMonthSelect.innerHTML = `<option value="all">All Months</option>`;
    sortedMonths.forEach(ym => {
        const opt = document.createElement("option");
        opt.value = ym;
        opt.textContent = formatMonthLabel(ym);
        filterMonthSelect.appendChild(opt);
    });
    filterMonthSelect.value = sortedMonths.includes(prevPassbookMonth) ? prevPassbookMonth : "all";
    activeMonthFilter = filterMonthSelect.value;

    const prevAnalyticsMonth = analyticsMonthFilter.value || "all";
    analyticsMonthFilter.innerHTML = `<option value="all">All Time</option>`;
    sortedMonths.forEach(ym => {
        const opt = document.createElement("option");
        opt.value = ym;
        opt.textContent = formatMonthLabel(ym);
        analyticsMonthFilter.appendChild(opt);
    });
    analyticsMonthFilter.value = sortedMonths.includes(prevAnalyticsMonth) ? prevAnalyticsMonth : "all";
}

// Smart Bank SMS Auto-Parser
function setupSmsParser() {
    const toggleBtn = document.getElementById("toggleSmsParserBtn");
    const box = document.getElementById("smsParserBox");
    const rawInput = document.getElementById("smsRawInput");
    const applyBtn = document.getElementById("parseSmsApplyBtn");

    toggleBtn?.addEventListener("click", () => {
        const opening = box.classList.contains("hidden");
        box.classList.toggle("hidden", !opening);
        toggleBtn.classList.toggle("active", opening);
        if (opening) rawInput.focus();
    });

    applyBtn?.addEventListener("click", () => {
        const text = rawInput.value.trim();
        if (!text) return;

        const amtMatch = text.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
        if (amtMatch) {
            const cleanNum = parseFloat(amtMatch[1].replace(/,/g, ""));
            if (!isNaN(cleanNum)) transactionAmount.value = cleanNum;
        }

        const isCredit = / (?:credited|received|deposited|refund|cr) /i.test(text);
        setFlowType(isCredit ? "income" : "expense");

        const merchantMatch = text.match(/(?:to|at|from|info[:\s]+)\s*([A-Za-z0-9 &._-]{2,26})(?=\s+(?:on|via|ref|upi|avl|bal|$))/i);
        if (merchantMatch && merchantMatch[1]) {
            const mName = merchantMatch[1].trim();
            transactionTitle.value = mName.charAt(0).toUpperCase() + mName.slice(1);
        }

        const lower = text.toLowerCase();
        if (/zomato|swiggy|cafe|food|restaurant|tea|coffee/.test(lower)) transactionCategory.value = "Food";
        else if (/uber|ola|rapido|metro|irctc|fuel|petrol/.test(lower)) transactionCategory.value = "Travel";
        else if (/amazon|flipkart|myntra|blinkit|zepto|mart/.test(lower)) transactionCategory.value = "Shopping";
        else if (/airtel|jio|electricity|wifi|broadband|bill/.test(lower)) transactionCategory.value = "Bills";

        transactionWallet.value = "UPI / Bank";
        updateLiveBalancePreview();
        box.classList.add("hidden");
        toggleBtn.classList.remove("active");
        rawInput.value = "";
        showToast("Extracted details from SMS");
    });
}

// Bottom Sheet Composer & Smart Chips
function renderSmartChips(flow) {
    const presets = QUICK_MERCHANT_PRESETS[flow] || [];
    smartMerchantChips.innerHTML = "";
    presets.forEach(item => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "merchant-chip";
        chip.textContent = item.label;
        chip.addEventListener("click", () => {
            document.querySelectorAll(".merchant-chip").forEach(c => c.classList.remove("selected"));
            chip.classList.add("selected");
            transactionTitle.value = item.title;
            if (item.cat) transactionCategory.value = item.cat;
            if (item.from) transactionWallet.value = item.from;
            if (item.to) transactionToWallet.value = item.to;
            updateLiveBalancePreview();
        });
        smartMerchantChips.appendChild(chip);
    });
}

function openComposer(isEdit = false, defaultFlow = "expense") {
    if (!isEdit) {
        resetTransactionForm();
        setFlowType(defaultFlow);
        if (activeWalletFilter !== "all") {
            transactionWallet.value = activeWalletFilter;
        }
    }
    composerModal.classList.remove("hidden");
    updateLiveBalancePreview();
    if (!isEdit) {
        setTimeout(() => transactionAmount.focus(), 60);
    }
}

function closeComposer() {
    composerModal.classList.add("hidden");
    resetTransactionForm();
}

function setFlowType(type) {
    transactionType.value = type;
    flowTabs.forEach(tab => tab.classList.toggle("active", tab.dataset.flow === type));

    const isTransfer = type === "transfer";
    const isLent = type === "lent";
    const isExpense = type === "expense";

    transactionToWallet.classList.toggle("hidden", !isTransfer);
    transactionCategory.classList.toggle("hidden", isTransfer);
    splitShareBox.classList.toggle("hidden", !isLent);
    passThroughBox.classList.toggle("hidden", !isExpense);

    if (!editTransactionId.value) {
        if (type === "income") addTransactionBtn.textContent = "Save Income";
        else if (isLent) addTransactionBtn.textContent = "Log Lent / Split";
        else if (isTransfer) addTransactionBtn.textContent = "Log Transfer";
        else addTransactionBtn.textContent = "Save Expense";
    }

    if (isTransfer && transactionToWallet.value === transactionWallet.value) {
        transactionToWallet.value = transactionWallet.value === "Cash" ? "UPI / Bank" : "Cash";
    } else if (!isTransfer && !editTransactionId.value) {
        if (type === "income" && transactionCategory.value === "Food") transactionCategory.value = "Salary";
        if ((type === "expense" || isLent) && transactionCategory.value === "Salary") transactionCategory.value = "Food";
    }

    updateSplitShareSummary();
    renderSmartChips(type);
    updateLiveBalancePreview();
}

function updateSplitShareSummary() {
    const total = Number(transactionAmount.value) || 0;
    const share = Math.min(total, Math.max(0, Number(myShareAmount.value) || 0));
    const owed = Math.max(0, total - share);
    splitShareSummary.textContent = `Owed to you: ${formatCurrency(owed)} • Hits your budget: ${formatCurrency(share)}`;
}

function updateLiveBalancePreview() {
    const editId = editTransactionId.value;
    const baseList = editId ? transactions.filter(t => t.id !== editId) : transactions;
    const { walletBalances } = computePassbookState(baseList);

    const srcWallet = transactionWallet.value || "UPI / Bank";
    const beforeVal = walletBalances[srcWallet] || 0;
    const enteredAmt = Number(transactionAmount.value) || 0;
    const type = transactionType.value;
    const afterVal = (type === "income" || type === "settlement") ? beforeVal + enteredAmt : beforeVal - enteredAmt;

    previewWalletLabel.textContent = `${srcWallet}:`;
    previewBeforeBal.textContent = formatCurrency(beforeVal, true);
    previewAfterBal.textContent = formatCurrency(afterVal, true);

    impactPill.classList.remove("negative", "warn");
    if (afterVal < 0) impactPill.classList.add("negative");
    else if (afterVal < minSafeBalance && type !== "income") impactPill.classList.add("warn");

    if (type === "lent") updateSplitShareSummary();
}

function setupComposer() {
    openQuickAddDesktop?.addEventListener("click", () => openComposer(false, "expense"));
    openTransferBtn?.addEventListener("click", () => openComposer(false, "transfer"));
    mobileFabAdd?.addEventListener("click", () => openComposer(false, "expense"));

    closeComposerBtn.addEventListener("click", closeComposer);
    cancelEditBtn.addEventListener("click", closeComposer);
    composerModal.addEventListener("click", (e) => {
        if (e.target === composerModal) closeComposer();
    });

    flowTabs.forEach(tab => tab.addEventListener("click", () => setFlowType(tab.dataset.flow)));
    transactionAmount.addEventListener("input", updateLiveBalancePreview);
    myShareAmount.addEventListener("input", updateSplitShareSummary);
    transactionWallet.addEventListener("change", updateLiveBalancePreview);
}

// Reconcile / Sync Actual Balance Modal
function openReconcileModal() {
    if (activeWalletFilter !== "all") recSyncWallet.value = activeWalletFilter;
    minSafeFloorInput.value = minSafeBalance;
    updateReconcilePreview();
    reconcileModal.classList.remove("hidden");
}

function updateReconcilePreview() {
    const { walletBalances } = computePassbookState(transactions);
    const w = recSyncWallet.value;
    const recorded = walletBalances[w] || 0;
    recRecordedBal.textContent = formatCurrency(recorded);

    const actualRaw = recActualBal.value;
    if (actualRaw === "") {
        recDiffPreview.textContent = "₹0.00";
        recDiffPreview.style.color = "var(--text-2)";
        return;
    }
    const diff = Number(actualRaw) - recorded;
    recDiffPreview.textContent = `${diff >= 0 ? "+" : "−"}${formatCurrency(Math.abs(diff))}`;
    recDiffPreview.style.color = diff >= 0 ? "var(--income)" : "var(--expense)";
}

function setupReconcileModal() {
    document.getElementById("openReconcileDesktop")?.addEventListener("click", openReconcileModal);
    document.getElementById("mobileSyncBalBtn")?.addEventListener("click", openReconcileModal);
    document.getElementById("safeFloorBadge")?.addEventListener("click", openReconcileModal);
    document.getElementById("closeReconcileBtn")?.addEventListener("click", () => reconcileModal.classList.add("hidden"));

    reconcileModal.addEventListener("click", (e) => {
        if (e.target === reconcileModal) reconcileModal.classList.add("hidden");
    });

    recSyncWallet.addEventListener("change", updateReconcilePreview);
    recActualBal.addEventListener("input", updateReconcilePreview);

    reconcileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        minSafeBalance = Math.max(0, Number(minSafeFloorInput.value) || 0);

        const w = recSyncWallet.value;
        const { walletBalances } = computePassbookState(transactions);
        const recorded = walletBalances[w] || 0;
        const actualRaw = recActualBal.value;

        if (actualRaw !== "") {
            const actual = Number(actualRaw);
            const diff = Number((actual - recorded).toFixed(2));
            if (!isNaN(actual) && Math.abs(diff) >= 0.01) {
                transactions.push({
                    id: generateId(),
                    title: `Balance Sync (${w})`,
                    amount: Math.abs(diff),
                    type: diff > 0 ? "income" : "expense",
                    category: "Adjustment",
                    wallet: w,
                    date: new Date().toISOString().split("T")[0],
                    note: `Synced to ${formatCurrency(actual)}`,
                    createdAt: Date.now()
                });
                showToast(`${w} synced to ${formatCurrency(actual)}`);
            } else {
                showToast("Settings saved");
            }
        } else {
            showToast("Safe floor updated");
        }

        recActualBal.value = "";
        saveData();
        reconcileModal.classList.add("hidden");
        refreshUI();
    });
}

// Backup & Export Modal
function setupBackupModal() {
    document.getElementById("openBackupDesktop")?.addEventListener("click", () => backupModal.classList.remove("hidden"));
    document.getElementById("mobileBackupBtn")?.addEventListener("click", () => backupModal.classList.remove("hidden"));
    document.getElementById("closeBackupBtn")?.addEventListener("click", () => backupModal.classList.add("hidden"));
    backupModal.addEventListener("click", (e) => {
        if (e.target === backupModal) backupModal.classList.add("hidden");
    });

    document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
        backupModal.classList.add("hidden");
        exportToCSV();
    });

    document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
        const payload = {
            version: "spendy-v6.1",
            exportedAt: new Date().toISOString(),
            transactions,
            budgets,
            recurringBills,
            minSafeBalance
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `spendy-backup-${new Date().toISOString().split("T")[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        backupModal.classList.add("hidden");
        showToast("Full JSON backup downloaded");
    });

    document.getElementById("importJsonInput")?.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(ev.target.result);
                if (Array.isArray(parsed.transactions)) {
                    transactions = parsed.transactions;
                    if (parsed.budgets) budgets = parsed.budgets;
                    if (parsed.recurringBills) recurringBills = parsed.recurringBills;
                    if (typeof parsed.minSafeBalance === "number") minSafeBalance = parsed.minSafeBalance;
                    saveData();
                    refreshUI();
                    backupModal.classList.add("hidden");
                    showToast(`Restored ${transactions.length} passbook entries`);
                } else {
                    showToast("Invalid Spendy backup file");
                }
            } catch {
                showToast("Could not read backup file");
            }
        };
        reader.readAsText(file);
        e.target.value = "";
    });
}

function setupEventListeners() {
    transactionForm.addEventListener("submit", handleTransactionSubmit);

    walletFilterSelect.addEventListener("change", (e) => {
        activeWalletFilter = e.target.value;
        refreshUI();
    });

    filterMonthSelect.addEventListener("change", (e) => {
        activeMonthFilter = e.target.value;
        renderTransactions();
    });

    analyticsMonthFilter.addEventListener("change", () => {
        renderCharts();
    });

    toggleSearchBtn.addEventListener("click", () => {
        const opening = searchBarDrawer.classList.contains("hidden");
        searchBarDrawer.classList.toggle("hidden", !opening);
        toggleSearchBtn.classList.toggle("active", opening);
        if (opening) searchTransactions.focus();
    });

    toggleFilterBtn.addEventListener("click", () => {
        const opening = filterDrawer.classList.contains("hidden");
        filterDrawer.classList.toggle("hidden", !opening);
        toggleFilterBtn.classList.toggle("active", opening);
    });

    searchTransactions.addEventListener("input", () => {
        clearSearchBtn.classList.toggle("hidden", !searchTransactions.value);
        renderTransactions();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchTransactions.value = "";
        clearSearchBtn.classList.add("hidden");
        renderTransactions();
    });

    segButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            segButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeTypeFilter = btn.dataset.type;
            renderTransactions();
        });
    });

    filterCategory.addEventListener("change", renderTransactions);
    sortBy.addEventListener("change", renderTransactions);

    resetFiltersBtn.addEventListener("click", () => {
        searchTransactions.value = "";
        clearSearchBtn.classList.add("hidden");
        activeTypeFilter = "all";
        activeMonthFilter = "all";
        filterMonthSelect.value = "all";
        segButtons.forEach(b => b.classList.toggle("active", b.dataset.type === "all"));
        filterCategory.value = "all";
        sortBy.value = "newest";
        renderTransactions();
    });

    // Delete & Undo
    cancelModalBtn.addEventListener("click", () => {
        confirmModal.classList.add("hidden");
        pendingDeleteId = null;
    });

    confirmDeleteBtn.addEventListener("click", () => {
        if (pendingDeleteId) {
            const idx = transactions.findIndex(t => t.id === pendingDeleteId);
            if (idx !== -1) {
                lastDeletedTx = transactions[idx];
                transactions.splice(idx, 1);
                saveData();
                refreshUI();
                showToast("Entry removed", true);
            }
        }
        confirmModal.classList.add("hidden");
        pendingDeleteId = null;
    });

    toastUndoBtn.addEventListener("click", () => {
        if (lastDeletedTx) {
            transactions.push(lastDeletedTx);
            lastDeletedTx = null;
            saveData();
            refreshUI();
            toast.classList.remove("visible");
            showToast("Entry restored");
        }
    });

    // Recurring Bills
    recurringForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("recTitle").value.trim();
        const amount = Number(document.getElementById("recAmount").value);
        const dueDay = Math.min(31, Math.max(1, Number(document.getElementById("recDueDay").value) || 1));
        const category = document.getElementById("recCategory").value;
        const wallet = document.getElementById("recWallet").value;
        const passThrough = document.getElementById("recIsPassThrough").checked;

        if (!title || amount <= 0) return;

        recurringBills.push({
            id: generateId(),
            title,
            amount,
            dueDay,
            category,
            wallet,
            passThrough,
            paidMonths: []
        });

        saveData();
        recurringForm.reset();
        document.getElementById("recDueDay").value = 5;
        refreshUI();
        showToast(`Added ${title}`);
    });

    // Budgets
    budgetForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const cat = budgetCategory.value;
        const limit = Math.max(0, Number(budgetLimit.value) || 0);

        budgets[cat] = limit;
        saveData();
        refreshUI();
        budgetLimit.value = "";
        showToast(`${cat} cap set to ${formatCurrency(limit, true)}`);
    });

    reportMonthSelector.addEventListener("change", (e) => renderMonthlyReport(e.target.value));
    document.getElementById("loadDemoBtn")?.addEventListener("click", loadSampleTransactions);
}

function handleTransactionSubmit(e) {
    e.preventDefault();
    titleError.textContent = "";
    amountError.textContent = "";
    dateError.textContent = "";

    const type = transactionType.value;
    const isTransfer = type === "transfer";
    const isLent = type === "lent";
    const isExpense = type === "expense";
    let title = transactionTitle.value.trim();
    const amountVal = Number(transactionAmount.value);
    const wallet = transactionWallet.value;
    const toWallet = transactionToWallet.value;
    const category = isTransfer ? "Transfer" : transactionCategory.value;
    const date = transactionDate.value;
    const note = transactionNote.value.trim();
    const isEdit = Boolean(editTransactionId.value);
    const passThrough = isExpense ? txPassThrough.checked : false;

    const shareVal = isLent ? Math.min(amountVal, Math.max(0, Number(myShareAmount.value) || 0)) : 0;

    if (!title) {
        title = isTransfer ? `${wallet} → ${toWallet}` : (isLent ? "Lent / Split" : category);
    }

    let hasError = false;
    if (!amountVal || isNaN(amountVal) || amountVal <= 0) {
        amountError.textContent = "Enter an amount greater than ₹0";
        hasError = true;
    }
    if (isTransfer && wallet === toWallet) {
        amountError.textContent = "Select two different wallets";
        hasError = true;
    }
    if (!date) {
        dateError.textContent = "Select a date";
        hasError = true;
    }
    if (hasError) return;

    if (isEdit) {
        const id = editTransactionId.value;
        const idx = transactions.findIndex(t => t.id === id);
        if (idx !== -1) {
            transactions[idx] = {
                ...transactions[idx],
                title,
                amount: amountVal,
                type,
                wallet,
                toWallet: isTransfer ? toWallet : null,
                myShare: isLent ? shareVal : 0,
                passThrough,
                category,
                date,
                note
            };
            showToast("Passbook updated");
        }
    } else {
        transactions.push({
            id: generateId(),
            title,
            amount: amountVal,
            type,
            wallet,
            toWallet: isTransfer ? toWallet : null,
            myShare: isLent ? shareVal : 0,
            passThrough,
            settled: false,
            category,
            date,
            note,
            createdAt: Date.now()
        });
        showToast(isLent ? "Logged to Owed & Passbook" : "Saved to passbook");
    }

    saveData();
    closeComposer();
    refreshUI();
}

function startEdit(id) {
    const item = transactions.find(t => t.id === id);
    if (!item) return;

    editTransactionId.value = item.id;
    transactionTitle.value = item.title;
    transactionAmount.value = item.amount;
    transactionWallet.value = item.wallet || "UPI / Bank";
    if (item.toWallet) transactionToWallet.value = item.toWallet;
    if (item.myShare) myShareAmount.value = item.myShare;
    txPassThrough.checked = Boolean(item.passThrough);
    transactionCategory.value = item.category;
    transactionDate.value = item.date;
    transactionNote.value = item.note || "";
    setFlowType(item.type === "settlement" ? "income" : item.type);

    formHeading.textContent = "Edit Entry";
    addTransactionBtn.textContent = "Update Entry";
    cancelEditBtn.classList.remove("hidden");

    openComposer(true, item.type);
}

function resetTransactionForm() {
    editTransactionId.value = "";
    transactionForm.reset();
    myShareAmount.value = "";
    txPassThrough.checked = false;
    setFlowType("expense");
    formHeading.textContent = "New Entry";
    cancelEditBtn.classList.add("hidden");
    titleError.textContent = "";
    amountError.textContent = "";
    dateError.textContent = "";
    transactionDate.value = new Date().toISOString().split("T")[0];
}

// 1-Tap Settle Lent / Split Money
function settleLentTransaction(txId) {
    const lentTx = transactions.find(t => t.id === txId);
    if (!lentTx || lentTx.settled) return;

    const owedAmt = getRecoverablePortion(lentTx);
    if (owedAmt <= 0) return;

    lentTx.settled = true;
    lentTx.settledDate = new Date().toISOString().split("T")[0];

    transactions.push({
        id: generateId(),
        title: `Returned: ${lentTx.title}`,
        amount: owedAmt,
        type: "settlement",
        wallet: lentTx.wallet || "UPI / Bank",
        category: "Recoverable",
        date: lentTx.settledDate,
        note: `Settled from ${lentTx.date}`,
        createdAt: Date.now()
    });

    saveData();
    refreshUI();
    showToast(`Settled ${formatCurrency(owedAmt, true)} back to ${lentTx.wallet || "UPI / Bank"}`);
}

function refreshUI() {
    populateMonthDropdowns();
    updateHeroAndSafeAllowance();
    renderActionStrip();
    renderTransactions();
    renderBillsAndSplitsTab();
    renderBudgets();
    renderCharts();
    renderMonthlyReport(reportMonthSelector.value);
}

function updateHeroAndSafeAllowance() {
    const { totalBalance: netTotal, walletBalances } = computePassbookState(transactions);

    walletFilterSelect.options[0].text = `All Accounts (${formatCurrency(netTotal, true)})`;
    walletFilterSelect.options[1].text = `UPI / Bank (${formatCurrency(walletBalances["UPI / Bank"] || 0, true)})`;
    walletFilterSelect.options[2].text = `Cash (${formatCurrency(walletBalances["Cash"] || 0, true)})`;
    walletFilterSelect.options[3].text = `Savings (${formatCurrency(walletBalances["Savings"] || 0, true)})`;

    const displayedBalance = activeWalletFilter === "all" ? netTotal : (walletBalances[activeWalletFilter] || 0);
    const absVal = Math.abs(displayedBalance);
    const wholePart = Math.floor(absVal).toLocaleString("en-IN");
    const paisePart = (absVal % 1).toFixed(2).substring(1);

    balWhole.textContent = `${displayedBalance < 0 ? "−" : ""}₹${wholePart}`;
    balPaise.textContent = paisePart;
    totalBalanceDisplay.classList.toggle("negative", displayedBalance < 0);

    safeFloorText.textContent = formatCurrency(minSafeBalance, true);

    const unsettledList = transactions.filter(t => t.type === "lent" && !t.settled && getRecoverablePortion(t) > 0);
    const totalOwed = unsettledList.reduce((sum, t) => sum + getRecoverablePortion(t), 0);

    if (totalOwed > 0) {
        owedSummaryChip.classList.remove("hidden");
        owedChipAmount.textContent = formatCurrency(totalOwed, true);
    } else {
        owedSummaryChip.classList.add("hidden");
    }

    // Current Month Discretionary Pocket Spend Chip on Hero
    const monthPrefix = getCurrentMonthPrefix();
    const currentMonthPocketSpend = transactions
        .filter(t => t.date.startsWith(monthPrefix))
        .reduce((s, t) => s + getPersonalExpensePortion(t), 0);
    thisMonthSpendChip.textContent = formatCurrency(currentMonthPocketSpend, true);

    // Safe-to-Spend Daily Allowance
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysLeft = Math.max(1, daysInMonth - now.getDate() + 1);

    const totalBudgetCap = Object.values(budgets).reduce((s, v) => s + Number(v), 0);
    const catSpend = {};
    transactions
        .filter(t => t.date.startsWith(monthPrefix))
        .forEach(t => {
            const pExp = getPersonalExpensePortion(t);
            if (pExp > 0) {
                catSpend[t.category] = (catSpend[t.category] || 0) + pExp;
            }
        });

    const budgetedSpent = Object.keys(budgets).reduce((sum, c) => sum + (catSpend[c] || 0), 0);
    const remainingBudget = totalBudgetCap - budgetedSpent;
    const dailySafe = remainingBudget / daysLeft;

    safeDaysPill.textContent = `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`;

    if (totalBudgetCap <= 0) {
        safeSpendFooter.classList.remove("over");
        safeDailyAllowance.textContent = "Set budget";
        safeSpendBarFill.style.width = "0%";
    } else if (remainingBudget < 0) {
        safeSpendFooter.classList.add("over");
        safeDailyAllowance.textContent = "₹0 / day";
        safeSpendBarFill.style.width = "100%";
    } else {
        safeSpendFooter.classList.remove("over");
        safeDailyAllowance.textContent = `${formatCurrency(dailySafe, true)} / day`;
        const remainingPct = Math.max(6, Math.min(100, Math.round((remainingBudget / totalBudgetCap) * 100)));
        safeSpendBarFill.style.width = `${remainingPct}%`;
    }
}

// Compact Action Strip on Home
let stripActionHandler = null;
function markRecurringPaid(recId) {
    const bill = recurringBills.find(r => r.id === recId);
    if (!bill) return;

    const monthPrefix = getCurrentMonthPrefix();
    if (!bill.paidMonths) bill.paidMonths = [];
    if (bill.paidMonths.includes(monthPrefix)) return;

    bill.paidMonths.push(monthPrefix);
    transactions.push({
        id: generateId(),
        title: bill.title,
        amount: Number(bill.amount),
        type: "expense",
        passThrough: Boolean(bill.passThrough),
        wallet: bill.wallet || "UPI / Bank",
        category: bill.category || "Bills",
        date: new Date().toISOString().split("T")[0],
        note: bill.passThrough ? "Fixed pass-through bill" : "Recurring monthly bill",
        createdAt: Date.now()
    });

    saveData();
    refreshUI();
    showToast(`Paid ${bill.title} (${formatCurrency(bill.amount, true)})`);
}

function renderActionStrip() {
    const monthPrefix = getCurrentMonthPrefix();
    const unpaidBills = recurringBills
        .filter(b => !(b.paidMonths || []).includes(monthPrefix))
        .sort((a, b) => a.dueDay - b.dueDay);
    const unsettledSplits = transactions
        .filter(t => t.type === "lent" && !t.settled && getRecoverablePortion(t) > 0);

    const totalBadgeCount = unpaidBills.length + unsettledSplits.length;
    if (totalBadgeCount > 0) {
        dueBillsNavBadge.textContent = totalBadgeCount;
        dueBillsNavBadge.classList.remove("hidden");
    } else {
        dueBillsNavBadge.classList.add("hidden");
    }

    if (unsettledSplits.length > 0) {
        const item = unsettledSplits[0];
        const owed = getRecoverablePortion(item);
        actionStripDot.className = "dbs-dot lent";
        actionStripTitle.textContent = item.title;
        const extra = unsettledSplits.length > 1 ? ` • +${unsettledSplits.length - 1} more` : "";
        actionStripMeta.textContent = `Owed ${formatCurrency(owed, true)} • ${item.date}${extra}`;
        actionStripBtn.textContent = "Settle";
        actionStripBtn.className = "btn-pay-chip settle";
        stripActionHandler = () => settleLentTransaction(item.id);
        actionStrip.classList.remove("hidden");
    } else if (unpaidBills.length > 0) {
        const bill = unpaidBills[0];
        actionStripDot.className = "dbs-dot";
        actionStripTitle.textContent = bill.title;
        const extra = unpaidBills.length > 1 ? ` • +${unpaidBills.length - 1} more` : "";
        actionStripMeta.textContent = `${formatCurrency(bill.amount, true)} • due ${bill.dueDay}th${extra}`;
        actionStripBtn.textContent = "1-tap Pay";
        actionStripBtn.className = "btn-pay-chip";
        stripActionHandler = () => markRecurringPaid(bill.id);
        actionStrip.classList.remove("hidden");
    } else {
        actionStrip.classList.add("hidden");
        stripActionHandler = null;
    }
}

actionStripBtn?.addEventListener("click", () => {
    if (stripActionHandler) stripActionHandler();
});

function renderBillsAndSplitsTab() {
    const unsettled = transactions.filter(t => t.type === "lent" && !t.settled && getRecoverablePortion(t) > 0);
    const totalOwed = unsettled.reduce((s, t) => s + getRecoverablePortion(t), 0);
    totalOwedHeader.textContent = formatCurrency(totalOwed, true);
    owedCountTag.textContent = `${unsettled.length} pending`;

    pendingSplitsContainer.innerHTML = "";
    if (unsettled.length === 0) {
        pendingSplitsContainer.innerHTML = `<div class="empty-state-clean" style="padding:18px 0;">All clear — no pending lent money to recover.</div>`;
    } else {
        unsettled.forEach(item => {
            const owed = getRecoverablePortion(item);
            const row = document.createElement("div");
            row.className = "list-card-row";
            row.innerHTML = `
                <div class="rec-left">
                    <div class="pb-avatar">🤝</div>
                    <div>
                        <div class="pb-title">${escapeHtml(item.title)}</div>
                        <div class="pb-sub">Owed ${formatCurrency(owed)} • Sent ${item.date} (${item.wallet})</div>
                    </div>
                </div>
                <div class="rec-right">
                    <button type="button" class="btn-pay-chip settle settle-now">Settle</button>
                </div>
            `;
            row.querySelector(".settle-now").addEventListener("click", () => settleLentTransaction(item.id));
            pendingSplitsContainer.appendChild(row);
        });
    }

    const monthPrefix = getCurrentMonthPrefix();
    recurringTotalMonthly.textContent = `Fixed ${formatCurrency(recurringBills.reduce((s, b) => s + Number(b.amount), 0), true)}/mo`;

    recurringListContainer.innerHTML = "";
    if (recurringBills.length === 0) {
        recurringListContainer.innerHTML = `<div class="empty-state-clean">No recurring bills added yet.</div>`;
        return;
    }

    [...recurringBills].sort((a, b) => a.dueDay - b.dueDay).forEach(bill => {
        const isPaid = (bill.paidMonths || []).includes(monthPrefix);
        const row = document.createElement("div");
        row.className = "list-card-row";
        row.innerHTML = `
            <div class="rec-left">
                <div class="due-badge">
                    <span>DUE</span>
                    <strong>${bill.dueDay}</strong>
                </div>
                <div>
                    <div class="pb-title">${escapeHtml(bill.title)} ${bill.passThrough ? '<span class="lent-pill-mini passthrough">Pass-through</span>' : ''}</div>
                    <div class="pb-sub">${formatCurrency(bill.amount)} • ${bill.wallet}</div>
                </div>
            </div>
            <div class="rec-right">
                ${isPaid
                    ? `<span class="paid-tag">✓ Paid</span>`
                    : `<button type="button" class="btn-pay-chip pay-now">1-tap Pay</button>`
                }
                <button type="button" class="dbs-more del-rec" title="Remove">×</button>
            </div>
        `;
        row.querySelector(".pay-now")?.addEventListener("click", () => markRecurringPaid(bill.id));
        row.querySelector(".del-rec").addEventListener("click", () => {
            recurringBills = recurringBills.filter(r => r.id !== bill.id);
            saveData();
            refreshUI();
            showToast("Bill removed");
        });
        recurringListContainer.appendChild(row);
    });
}

// Render Passbook Feed (Month-Wise Section Banners + Daily Closing + Prev -> After Trails)
function renderTransactions() {
    const query = searchTransactions.value.toLowerCase().trim();
    const cat = filterCategory.value;
    const order = sortBy.value;

    const { trailMap } = computePassbookState(transactions);

    let filtered = transactions.filter(t => {
        const matchesWallet = activeWalletFilter === "all"
            || t.wallet === activeWalletFilter
            || (t.type === "transfer" && t.toWallet === activeWalletFilter);
        const matchesMonth = activeMonthFilter === "all" || (t.date && t.date.startsWith(activeMonthFilter));
        const matchesQuery =
            t.title.toLowerCase().includes(query) ||
            t.category.toLowerCase().includes(query) ||
            (t.wallet && t.wallet.toLowerCase().includes(query)) ||
            (t.note && t.note.toLowerCase().includes(query));
        const matchesType = activeTypeFilter === "all" || t.type === activeTypeFilter;
        const matchesCat = cat === "all" || t.category === cat;

        return matchesWallet && matchesMonth && matchesQuery && matchesType && matchesCat;
    });

    filtered.sort((a, b) => {
        const idxA = trailMap.get(a.id)?.chronoIndex ?? 0;
        const idxB = trailMap.get(b.id)?.chronoIndex ?? 0;
        if (order === "newest") return idxB - idxA;
        if (order === "oldest") return idxA - idxB;
        if (order === "highest") return Number(b.amount) - Number(a.amount);
        if (order === "lowest") return Number(a.amount) - Number(b.amount);
        return 0;
    });

    transactionList.innerHTML = "";
    if (filtered.length === 0) {
        transactionList.innerHTML = `<div class="empty-state-clean">No passbook entries found. Tap <strong>+</strong> below to log a transaction.</div>`;
        return;
    }

    // Monthly totals for each month banner
    const monthTotalsMap = new Map();
    filtered.forEach(tx => {
        const ym = tx.date.slice(0, 7);
        if (!monthTotalsMap.has(ym)) monthTotalsMap.set(ym, { inflow: 0, pocketOut: 0 });
        const entry = monthTotalsMap.get(ym);
        if (tx.type === "income") entry.inflow += Number(tx.amount) || 0;
        entry.pocketOut += getPersonalExpensePortion(tx);
    });

    const dailyClosingMap = new Map();
    [...transactions]
        .sort((a, b) => (trailMap.get(a.id)?.chronoIndex ?? 0) - (trailMap.get(b.id)?.chronoIndex ?? 0))
        .forEach(tx => {
            const tr = trailMap.get(tx.id);
            if (!tr) return;
            dailyClosingMap.set(tx.date, activeWalletFilter === "all" ? tr.afterTotal : tr.afterWallet);
        });

    let lastMonthBanner = null;
    let lastDateHeader = null;

    filtered.forEach(item => {
        const itemMonth = item.date.slice(0, 7);

        // Month-Wise Divider Banner
        if ((order === "newest" || order === "oldest") && itemMonth !== lastMonthBanner) {
            lastMonthBanner = itemMonth;
            const mStat = monthTotalsMap.get(itemMonth) || { inflow: 0, pocketOut: 0 };
            const mBanner = document.createElement("div");
            mBanner.className = "month-group-banner";
            mBanner.innerHTML = `
                <strong>${formatMonthLabel(itemMonth)}</strong>
                <div class="month-group-stats">
                    <span class="m-in">+${formatCurrency(mStat.inflow, true)}</span>
                    <span class="m-out">Pocket −${formatCurrency(mStat.pocketOut, true)}</span>
                </div>
            `;
            transactionList.appendChild(mBanner);
        }

        if ((order === "newest" || order === "oldest") && item.date !== lastDateHeader) {
            lastDateHeader = item.date;
            const closingVal = dailyClosingMap.get(item.date);
            const divider = document.createElement("div");
            divider.className = "date-divider-row";
            divider.innerHTML = `
                <span>${formatReadableDate(item.date)}</span>
                ${closingVal !== undefined ? `<span>Closing ${formatCurrency(closingVal, true)}</span>` : ""}
            `;
            transactionList.appendChild(divider);
        }

        const trail = trailMap.get(item.id) || { prevTotal: 0, afterTotal: 0, prevWallet: 0, afterWallet: 0 };
        const useWalletSpecific = activeWalletFilter !== "all";
        const prevBal = useWalletSpecific ? trail.prevWallet : trail.prevTotal;
        const afterBal = useWalletSpecific ? trail.afterWallet : trail.afterTotal;

        const isBelowFloor = minSafeBalance > 0 && afterBal < minSafeBalance && (item.type === "expense" || item.type === "lent");
        const icon = item.type === "lent" ? '🤝' : (CATEGORY_ICONS[item.category] || '💸');
        const sign = (item.type === "income" || item.type === "settlement") ? "+" : ((item.type === "expense" || item.type === "lent") ? "−" : "");
        const amtClass = item.type === "settlement" ? "income" : item.type;
        const walletSub = item.type === "transfer" ? `${item.wallet} → ${item.toWallet}` : (item.wallet || "UPI / Bank");
        const isExpanded = expandedTxId === item.id;

        let statusBadge = "";
        if (item.type === "lent") {
            const owed = getRecoverablePortion(item);
            statusBadge = item.settled
                ? `<span class="lent-pill-mini settled">Settled</span>`
                : `<span class="lent-pill-mini">Owed ${formatCurrency(owed, true)}</span>`;
        } else if (item.passThrough) {
            statusBadge = `<span class="lent-pill-mini passthrough">Pass-through</span>`;
        }

        const el = document.createElement("div");
        el.className = "passbook-item";
        el.innerHTML = `
            <div class="pb-main-tap">
                <div class="pb-left">
                    <div class="pb-avatar">${icon}</div>
                    <div class="pb-text">
                        <div class="pb-title-line">
                            <span class="pb-title">${escapeHtml(item.title)}</span>
                            ${statusBadge}
                        </div>
                        <div class="pb-sub">${escapeHtml(walletSub)} • ${escapeHtml(item.category)}</div>
                    </div>
                </div>
                <div class="pb-right">
                    <div class="pb-amount ${amtClass}">${sign}${formatCurrency(item.amount)}</div>
                    <div class="pb-trail ${isBelowFloor ? 'warn' : ''}">${formatCurrency(prevBal, true)} → ${formatCurrency(afterBal, true)}</div>
                </div>
            </div>
            <div class="pb-expand-drawer ${isExpanded ? '' : 'hidden'}">
                <span>${item.note ? escapeHtml(item.note) : item.date}</span>
                <div class="pb-expand-actions">
                    ${(item.type === "lent" && !item.settled) ? `<button type="button" class="pb-act-btn settle settle-act">Settle</button>` : ""}
                    <button type="button" class="pb-act-btn edit-act">Edit</button>
                    <button type="button" class="pb-act-btn danger del-act">Delete</button>
                </div>
            </div>
        `;

        el.querySelector(".pb-main-tap").addEventListener("click", () => {
            expandedTxId = expandedTxId === item.id ? null : item.id;
            renderTransactions();
        });

        el.querySelector(".settle-act")?.addEventListener("click", (e) => {
            e.stopPropagation();
            settleLentTransaction(item.id);
        });

        el.querySelector(".edit-act").addEventListener("click", (e) => {
            e.stopPropagation();
            startEdit(item.id);
        });

        el.querySelector(".del-act").addEventListener("click", (e) => {
            e.stopPropagation();
            pendingDeleteId = item.id;
            confirmModal.classList.remove("hidden");
        });

        transactionList.appendChild(el);
    });
}

function formatReadableDate(isoDate) {
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    if (isoDate === today) return "Today";
    if (isoDate === yesterday) return "Yesterday";
    const [y, m, d] = isoDate.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

// Budgets with Mid-Month Burn-Rate Velocity + Tap-to-Drill-Down into Category Transactions
function renderBudgets() {
    budgetBarsList.innerHTML = "";
    const now = new Date();
    const monthPrefix = getCurrentMonthPrefix();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const monthElapsedPct = Math.round((now.getDate() / daysInMonth) * 100);

    const monthlySpend = {};
    transactions
        .filter(t => t.date.startsWith(monthPrefix))
        .forEach(t => {
            const pExp = getPersonalExpensePortion(t);
            if (pExp > 0) {
                monthlySpend[t.category] = (monthlySpend[t.category] || 0) + pExp;
            }
        });

    Object.keys(budgets).forEach(cat => {
        const spent = monthlySpend[cat] || 0;
        const limit = budgets[cat];
        if (limit <= 0 && spent <= 0) return;
        const safeLim = Math.max(1, limit);
        const pct = Math.min(100, Math.round((spent / safeLim) * 100));
        const rawPct = Math.round((spent / safeLim) * 100);
        const rem = limit - spent;
        const barColor = rem < 0 ? 'var(--expense)' : 'var(--lime)';

        let paceBadge = "";
        if (rem < 0) {
            paceBadge = `<span class="pace-badge over">Exceeded</span>`;
        } else if (rawPct > monthElapsedPct + 15 && spent > 0) {
            paceBadge = `<span class="pace-badge">Fast Burn</span>`;
        }

        const tile = document.createElement("div");
        tile.className = "budget-tile";
        tile.title = `Tap to view ${cat} transactions for this month`;
        tile.innerHTML = `
            <div class="bt-top">
                <span>${CATEGORY_ICONS[cat] || ''} ${cat} ${paceBadge}</span>
                <span>${formatCurrency(spent, true)} / ${formatCurrency(limit, true)}</span>
            </div>
            <div class="ss-track"><div class="ss-fill" style="width:${pct}%;background:${barColor}"></div></div>
            <div class="bt-foot">
                <span>${rawPct}% used (Day ${now.getDate()}/${daysInMonth})</span>
                <span>${rem < 0 ? `Over ${formatCurrency(Math.abs(rem), true)}` : `${formatCurrency(rem, true)} left`}</span>
            </div>
        `;
        tile.addEventListener("click", () => {
            filterMonthSelect.value = monthPrefix;
            activeMonthFilter = monthPrefix;
            filterCategory.value = cat;
            filterDrawer.classList.remove("hidden");
            toggleFilterBtn.classList.add("active");
            switchTab("dashboard");
            renderTransactions();
            showToast(`Filtered: ${cat} (${formatMonthLabel(monthPrefix)})`);
        });
        budgetBarsList.appendChild(tile);
    });
}

// Charts (Supports Month Filter + Excludes Lent Money & Pass-Through Rent)
function renderCharts() {
    const selectedMonth = analyticsMonthFilter?.value || "all";
    const scopedTx = selectedMonth === "all"
        ? transactions
        : transactions.filter(t => t.date.startsWith(selectedMonth));

    const inc = scopedTx.filter(t => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
    const exp = scopedTx.reduce((s, t) => s + getPersonalExpensePortion(t), 0);
    const totalOwed = transactions
        .filter(t => t.type === "lent" && !t.settled && getRecoverablePortion(t) > 0)
        .reduce((s, t) => s + getRecoverablePortion(t), 0);

    totalIncome.textContent = formatCurrency(inc);
    totalExpense.textContent = formatCurrency(exp);
    analyticsOwedTotal.textContent = formatCurrency(totalOwed);
    const rate = inc > 0 ? Math.max(0, Math.round(((inc - exp) / inc) * 100)) : 0;
    analyticsSavingsRate.textContent = `${rate}%`;

    if (typeof Chart === 'undefined') return;

    const categoryTotals = {};
    scopedTx.forEach(t => {
        const pExp = getPersonalExpensePortion(t);
        if (pExp > 0) {
            categoryTotals[t.category] = (categoryTotals[t.category] || 0) + pExp;
        }
    });

    if (categoryDonutChart) categoryDonutChart.destroy();
    const donutCtx = document.getElementById("categoryDonutChart")?.getContext("2d");
    if (donutCtx) {
        const labels = Object.keys(categoryTotals);
        const data = Object.values(categoryTotals);
        categoryDonutChart = new Chart(donutCtx, {
            type: 'doughnut',
            data: {
                labels: labels.length ? labels : ['No Pocket Spend'],
                datasets: [{
                    data: data.length ? data : [1],
                    backgroundColor: ['#CCFF33', '#34D399', '#60A5FA', '#FBBF24', '#F87171', '#A78BFA'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: { legend: { position: 'bottom', labels: { color: '#939DAC', boxWidth: 10, padding: 14 } } }
            }
        });
    }

    const monthMap = {};
    transactions.forEach(t => {
        const m = t.date.slice(0, 7);
        if (!monthMap[m]) monthMap[m] = { income: 0, expense: 0 };
        if (t.type === "income") monthMap[m].income += Number(t.amount);
        monthMap[m].expense += getPersonalExpensePortion(t);
    });
    const sortedMonths = Object.keys(monthMap).sort().slice(-6);

    if (monthlyBarChart) monthlyBarChart.destroy();
    const barCtx = document.getElementById("monthlyBarChart")?.getContext("2d");
    if (barCtx) {
        monthlyBarChart = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: sortedMonths.length ? sortedMonths : ['Current'],
                datasets: [
                    { label: 'Inflow', data: sortedMonths.map(m => monthMap[m].income), backgroundColor: '#34D399', borderRadius: 6 },
                    { label: 'Pocket Spend', data: sortedMonths.map(m => monthMap[m].expense), backgroundColor: '#F87171', borderRadius: 6 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { ticks: { color: '#939DAC' }, grid: { display: false } },
                    y: { ticks: { color: '#939DAC' }, grid: { color: 'rgba(255,255,255,0.05)' } }
                },
                plugins: { legend: { labels: { color: '#939DAC' } } }
            }
        });
    }

    const timelineTotals = {};
    [...scopedTx]
        .sort((a, b) => a.date.localeCompare(b.date))
        .forEach(t => {
            const pExp = getPersonalExpensePortion(t);
            if (pExp > 0) {
                timelineTotals[t.date] = (timelineTotals[t.date] || 0) + pExp;
            }
        });
    const trendLabels = Object.keys(timelineTotals).slice(-14);

    if (spendingTrendChart) spendingTrendChart.destroy();
    const lineCtx = document.getElementById("spendingTrendChart")?.getContext("2d");
    if (lineCtx) {
        spendingTrendChart = new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: trendLabels.length ? trendLabels : ['Today'],
                datasets: [{
                    label: 'Daily Pocket Spend (₹)',
                    data: trendLabels.length ? trendLabels.map(d => timelineTotals[d]) : [0],
                    borderColor: '#CCFF33',
                    backgroundColor: 'rgba(204, 255, 51, 0.1)',
                    fill: true,
                    tension: 0.35
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { ticks: { color: '#939DAC' }, grid: { display: false } },
                    y: { ticks: { color: '#939DAC' }, grid: { color: 'rgba(255,255,255,0.05)' } }
                },
                plugins: { legend: { labels: { color: '#939DAC' } } }
            }
        });
    }
}

// Monthly Audit with Projected Month-End Spend & Top 3 Spend Leaks
function renderMonthlyReport(selectedMonth) {
    if (!selectedMonth) return;
    const currentMonthTx = transactions.filter(t => t.date.startsWith(selectedMonth));
    const inc = currentMonthTx.filter(t => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
    const exp = currentMonthTx.reduce((s, t) => s + getPersonalExpensePortion(t), 0);
    const passThroughSum = currentMonthTx.filter(t => t.passThrough).reduce((s, t) => s + Number(t.amount), 0);
    const net = inc - exp - passThroughSum;

    repIncome.textContent = formatCurrency(inc, true);
    repExpense.textContent = formatCurrency(exp, true);
    repNet.textContent = formatCurrency(net, true);
    repNet.style.color = net < 0 ? 'var(--expense)' : 'var(--income)';

    const catMap = {};
    currentMonthTx.forEach(t => {
        const pExp = getPersonalExpensePortion(t);
        if (pExp > 0) {
            catMap[t.category] = (catMap[t.category] || 0) + pExp;
        }
    });

    let topCat = "—";
    let maxSpend = 0;
    for (const [c, amt] of Object.entries(catMap)) {
        if (amt > maxSpend) {
            maxSpend = amt;
            topCat = `${c} (${formatCurrency(amt, true)})`;
        }
    }
    repTopCategory.textContent = topCat;

    const [year, month] = selectedMonth.split("-").map(Number);
    const prevDate = new Date(year, month - 2, 1);
    const prevMonthStr = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}`;
    const prevExp = transactions
        .filter(t => t.date.startsWith(prevMonthStr))
        .reduce((s, t) => s + getPersonalExpensePortion(t), 0);

    let diffText = "No pocket spend data in previous month";
    if (prevExp > 0) {
        const delta = ((exp - prevExp) / prevExp) * 100;
        const higher = delta > 0;
        diffText = `${Math.abs(delta).toFixed(1)}% ${higher ? 'more' : 'less'} than ${prevMonthStr}`;
    }

    const now = new Date();
    const isCurrentMonth = selectedMonth === getCurrentMonthPrefix();
    const daysInMonth = new Date(year, month, 0).getDate();
    const projectedTotal = isCurrentMonth ? Math.round((exp / Math.max(1, now.getDate())) * daysInMonth) : exp;

    // Top 3 Biggest Discretionary Expenses
    const topLeaks = currentMonthTx
        .map(t => ({ title: t.title, date: t.date, amt: getPersonalExpensePortion(t) }))
        .filter(x => x.amt > 0)
        .sort((a, b) => b.amt - a.amt)
        .slice(0, 3);

    const leaksHtml = topLeaks.length
        ? topLeaks.map((l, idx) => `<div class="list-card-row"><span>#${idx + 1} ${escapeHtml(l.title)} (${l.date})</span><strong class="expense-text">${formatCurrency(l.amt, true)}</strong></div>`).join("")
        : "";

    repComparisonDetails.innerHTML = `
        <div class="list-card-row"><span>Pocket Spend vs Last Month</span><strong>${diffText}</strong></div>
        <div class="list-card-row"><span>${isCurrentMonth ? 'Projected Month-End Pocket Spend' : 'Final Month Pocket Spend'}</span><strong>${formatCurrency(projectedTotal, true)}</strong></div>
        ${passThroughSum > 0 ? `<div class="list-card-row"><span>Fixed Pass-Through Bills Paid</span><strong>${formatCurrency(passThroughSum, true)}</strong></div>` : ""}
        ${leaksHtml}
    `;
}

// Export CSV
function exportToCSV() {
    if (transactions.length === 0) {
        showToast("No entries to export");
        return;
    }

    const { trailMap } = computePassbookState(transactions);
    const ordered = [...transactions].sort((a, b) => (trailMap.get(a.id)?.chronoIndex ?? 0) - (trailMap.get(b.id)?.chronoIndex ?? 0));

    const headers = [
        "Date", "Month", "Title", "Wallet", "To Wallet", "Category", "Type",
        "Amount (INR)", "Pocket Share", "Owed Amount", "Pass-Through", "Settled",
        "Wallet Prev Bal", "Wallet After Bal", "Total Prev Bal", "Total After Bal", "Note"
    ];
    const rows = ordered.map(tx => {
        const tr = trailMap.get(tx.id);
        return [
            tx.date,
            tx.date.slice(0, 7),
            `"${(tx.title || "").replace(/"/g, '""')}"`,
            tx.wallet || "UPI / Bank",
            tx.toWallet || "",
            tx.category,
            tx.type,
            Number(tx.amount).toFixed(2),
            getPersonalExpensePortion(tx).toFixed(2),
            getRecoverablePortion(tx).toFixed(2),
            tx.passThrough ? "Yes" : "No",
            tx.type === "lent" ? (tx.settled ? "Yes" : "No") : "",
            tr.prevWallet.toFixed(2),
            tr.afterWallet.toFixed(2),
            tr.prevTotal.toFixed(2),
            tr.afterTotal.toFixed(2),
            `"${(tx.note || "").replace(/"/g, '""')}"`
        ].join(",");
    });

    const blob = new Blob([[headers.join(","), ...rows].join("
")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `spendy-passbook-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Passbook exported to CSV");
}

function loadSampleTransactions() {
    const today = new Date();
    const fmt = (daysAgo) => new Date(today.getTime() - daysAgo * 86400000).toISOString().split("T")[0];
    const lastMonthDate = new Date(today.getFullYear(), today.getMonth() - 1, 18).toISOString().split("T")[0];

    transactions = [
        { id: generateId(), title: "From Parents (Oct)", amount: 3000, type: "income", wallet: "UPI / Bank", category: "Salary", date: lastMonthDate, note: "Monthly allowance", createdAt: Date.now() - 900000 },
        { id: generateId(), title: "PG Rent (Oct)", amount: 2500, type: "expense", passThrough: true, wallet: "UPI / Bank", category: "Bills", date: lastMonthDate, note: "Pass-through rent", createdAt: Date.now() - 850000 },
        { id: generateId(), title: "From Parents", amount: 3000, type: "income", wallet: "UPI / Bank", category: "Salary", date: fmt(3), note: "Monthly pocket money", createdAt: Date.now() - 700000 },
        { id: generateId(), title: "PG Rent", amount: 2500, type: "expense", passThrough: true, wallet: "UPI / Bank", category: "Bills", date: fmt(2), note: "Pass-through rent", createdAt: Date.now() - 600000 },
        { id: generateId(), title: "Friend Spot (Rahul)", amount: 100, type: "lent", myShare: 0, settled: false, wallet: "UPI / Bank", category: "Recoverable", date: fmt(1), note: "Rahul owes ₹100", createdAt: Date.now() - 400000 },
        { id: generateId(), title: "Canteen Chai & Samosa", amount: 45, type: "expense", wallet: "UPI / Bank", category: "Food", date: fmt(0), note: "Evening break", createdAt: Date.now() - 100000 }
    ];

    recurringBills = [
        { id: "rec_pg", title: "PG Rent", amount: 2500, dueDay: 5, category: "Bills", wallet: "UPI / Bank", passThrough: true, paidMonths: [] }
    ];

    budgets = {
        Food: 250,
        Travel: 150,
        Shopping: 0,
        Bills: 0,
        Subscriptions: 0,
        General: 100
    };

    saveData();
    refreshUI();
    showToast("Sample passbook loaded");
}

function registerPWA() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        });
    }
}

document.addEventListener("DOMContentLoaded", initApp);
