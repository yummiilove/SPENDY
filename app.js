// State Management
let transactions = [];
let budgets = {
    Food: 4500,
    Travel: 2000,
    Shopping: 3000,
    Bills: 7500,
    Subscriptions: 1000,
    General: 2000
};
let recurringBills = [];
let minSafeBalance = 2000;

let pendingDeleteId = null;
let lastDeletedTx = null;
let activeTypeFilter = "all";
let activeWalletFilter = "all";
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
        { label: "Freelance 💼", title: "Freelance Payout", cat: "Salary" },
        { label: "Allowance 💰", title: "Monthly Allowance", cat: "Salary" },
        { label: "Refund ↩️", title: "UPI Refund", cat: "General" }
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

const safeSpendFooter = document.getElementById("safeSpendFooter");
const safeDailyAllowance = document.getElementById("safeDailyAllowance");
const safeDaysPill = document.getElementById("safeDaysPill");
const safeSpendBarFill = document.getElementById("safeSpendBarFill");

const dueBillStrip = document.getElementById("dueBillStrip");
const dueBillTitle = document.getElementById("dueBillTitle");
const dueBillMeta = document.getElementById("dueBillMeta");
const dueBillPayBtn = document.getElementById("dueBillPayBtn");
const dueBillsNavBadge = document.getElementById("dueBillsNavBadge");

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

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const txCountBadge = document.getElementById("txCountBadge");
const analyticsSavingsRate = document.getElementById("analyticsSavingsRate");

// Recurring Bills
const recurringForm = document.getElementById("recurringForm");
const recurringListContainer = document.getElementById("recurringListContainer");
const recurringTotalMonthly = document.getElementById("recurringTotalMonthly");
const recMonthLabel = document.getElementById("recMonthLabel");

// Reconcile Modal
const reconcileModal = document.getElementById("reconcileModal");
const reconcileForm = document.getElementById("reconcileForm");
const recSyncWallet = document.getElementById("recSyncWallet");
const recRecordedBal = document.getElementById("recRecordedBal");
const recActualBal = document.getElementById("recActualBal");
const recDiffPreview = document.getElementById("recDiffPreview");
const minSafeFloorInput = document.getElementById("minSafeFloorInput");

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

// Navigation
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

function formatCurrency(num, compact = false) {
    const val = Number(num) || 0;
    const sign = val < 0 ? "−" : "";
    const abs = Math.abs(val);
    if (compact && abs >= 100000) {
        return `${sign}₹${(abs / 100000).toFixed(2)}L`;
    }
    if (compact) {
        return `${sign}₹${abs.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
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

// Storage & Seamless Migration from v2/v3/v4
function loadData() {
    try {
        const rawTx = localStorage.getItem("spendy_transactions_v5")
            || localStorage.getItem("spendy_transactions_v4")
            || localStorage.getItem("spendy_transactions_v3")
            || localStorage.getItem("spendy_transactions_v2");
        transactions = rawTx ? JSON.parse(rawTx) : [];
        transactions = transactions.map(t => ({
            ...t,
            wallet: t.wallet || "UPI / Bank"
        }));

        const rawBudgets = localStorage.getItem("spendy_budgets_v5")
            || localStorage.getItem("spendy_budgets_v4")
            || localStorage.getItem("spendy_budgets_v3")
            || localStorage.getItem("spendy_budgets_v2");
        if (rawBudgets) budgets = JSON.parse(rawBudgets);

        const rawRec = localStorage.getItem("spendy_recurring_v5") || localStorage.getItem("spendy_recurring_v4");
        recurringBills = rawRec ? JSON.parse(rawRec) : [
            { id: "rec_pg", title: "PG Rent", amount: 6500, dueDay: 5, category: "Bills", wallet: "UPI / Bank", paidMonths: [] },
            { id: "rec_wifi", title: "Wi-Fi Broadband", amount: 599, dueDay: 12, category: "Bills", wallet: "UPI / Bank", paidMonths: [] },
            { id: "rec_sub", title: "Spotify / YT Student", amount: 119, dueDay: 18, category: "Subscriptions", wallet: "UPI / Bank", paidMonths: [] }
        ];

        const storedFloor = localStorage.getItem("spendy_safe_floor_v5") ?? localStorage.getItem("spendy_safe_floor_v4");
        if (storedFloor !== null) minSafeBalance = Number(storedFloor) || 0;
    } catch (err) {
        console.error("Load failed", err);
        transactions = [];
    }
}

function saveData() {
    localStorage.setItem("spendy_transactions_v5", JSON.stringify(transactions));
    localStorage.setItem("spendy_budgets_v5", JSON.stringify(budgets));
    localStorage.setItem("spendy_recurring_v5", JSON.stringify(recurringBills));
    localStorage.setItem("spendy_safe_floor_v5", String(minSafeBalance));
}

// Chronological Multi-Wallet Passbook Engine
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

        if (tx.type === "income") {
            totalRunning += amt;
            walletRunning[srcWallet] += amt;
        } else if (tx.type === "expense") {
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

// Init
function initApp() {
    loadData();
    const today = new Date().toISOString().split("T")[0];
    transactionDate.value = today;
    reportMonthSelector.value = today.slice(0, 7);

    setupNavigation();
    setupComposer();
    setupReconcileModal();
    setupEventListeners();
    refreshUI();
    registerPWA();
}

function switchTab(target) {
    navButtons.forEach(b => b.classList.toggle("active", b.dataset.tab === target));
    tabViews.forEach(v => v.classList.toggle("active", v.id === `tab-${target}`));

    if (target === "analytics") renderCharts();
    if (target === "budgets") renderBudgets();
    if (target === "recurring") renderRecurringSection();
    if (target === "reports") renderMonthlyReport(reportMonthSelector.value);
}

function setupNavigation() {
    navButtons.forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    document.getElementById("dueBillAllBtn")?.addEventListener("click", () => switchTab("recurring"));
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
    transactionToWallet.classList.toggle("hidden", !isTransfer);
    transactionCategory.classList.toggle("hidden", isTransfer);

    if (!editTransactionId.value) {
        addTransactionBtn.textContent = type === "income"
            ? "Save Income"
            : (isTransfer ? "Log Transfer" : "Save Expense");
    }

    if (isTransfer && transactionToWallet.value === transactionWallet.value) {
        transactionToWallet.value = transactionWallet.value === "Cash" ? "UPI / Bank" : "Cash";
    } else if (!isTransfer && !editTransactionId.value) {
        if (type === "income" && transactionCategory.value === "Food") transactionCategory.value = "Salary";
        if (type === "expense" && transactionCategory.value === "Salary") transactionCategory.value = "Food";
    }

    renderSmartChips(type);
    updateLiveBalancePreview();
}

function updateLiveBalancePreview() {
    const editId = editTransactionId.value;
    const baseList = editId ? transactions.filter(t => t.id !== editId) : transactions;
    const { walletBalances } = computePassbookState(baseList);

    const srcWallet = transactionWallet.value || "UPI / Bank";
    const beforeVal = walletBalances[srcWallet] || 0;
    const enteredAmt = Number(transactionAmount.value) || 0;
    const type = transactionType.value;
    const afterVal = type === "income" ? beforeVal + enteredAmt : beforeVal - enteredAmt;

    previewWalletLabel.textContent = `${srcWallet}:`;
    previewBeforeBal.textContent = formatCurrency(beforeVal, true);
    previewAfterBal.textContent = formatCurrency(afterVal, true);

    impactPill.classList.remove("negative", "warn");
    if (afterVal < 0) impactPill.classList.add("negative");
    else if (afterVal < minSafeBalance && type !== "income") impactPill.classList.add("warn");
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

function setupEventListeners() {
    transactionForm.addEventListener("submit", handleTransactionSubmit);

    walletFilterSelect.addEventListener("change", (e) => {
        activeWalletFilter = e.target.value;
        refreshUI();
    });

    // Collapsible Search & Filter Toggles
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

        if (!title || amount <= 0) return;

        recurringBills.push({
            id: generateId(),
            title,
            amount,
            dueDay,
            category,
            wallet,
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
        const limit = Number(budgetLimit.value);
        if (limit <= 0) return;

        budgets[cat] = limit;
        saveData();
        refreshUI();
        budgetLimit.value = "";
        showToast(`${cat} cap set to ${formatCurrency(limit, true)}`);
    });

    reportMonthSelector.addEventListener("change", (e) => renderMonthlyReport(e.target.value));
    document.getElementById("exportCsvBtn")?.addEventListener("click", exportToCSV);
    document.getElementById("mobileExportBtn")?.addEventListener("click", exportToCSV);
    document.getElementById("loadDemoBtn")?.addEventListener("click", loadSampleTransactions);
}

function handleTransactionSubmit(e) {
    e.preventDefault();
    titleError.textContent = "";
    amountError.textContent = "";
    dateError.textContent = "";

    const type = transactionType.value;
    const isTransfer = type === "transfer";
    let title = transactionTitle.value.trim();
    const amountVal = Number(transactionAmount.value);
    const wallet = transactionWallet.value;
    const toWallet = transactionToWallet.value;
    const category = isTransfer ? "Transfer" : transactionCategory.value;
    const date = transactionDate.value;
    const note = transactionNote.value.trim();
    const isEdit = Boolean(editTransactionId.value);

    if (!title) {
        title = isTransfer ? `${wallet} → ${toWallet}` : category;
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
            category,
            date,
            note,
            createdAt: Date.now()
        });
        showToast("Saved to passbook");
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
    transactionCategory.value = item.category;
    transactionDate.value = item.date;
    transactionNote.value = item.note || "";
    setFlowType(item.type);

    formHeading.textContent = "Edit Entry";
    addTransactionBtn.textContent = "Update Entry";
    cancelEditBtn.classList.remove("hidden");

    openComposer(true, item.type);
}

function resetTransactionForm() {
    editTransactionId.value = "";
    transactionForm.reset();
    setFlowType("expense");
    formHeading.textContent = "New Entry";
    cancelEditBtn.classList.add("hidden");
    titleError.textContent = "";
    amountError.textContent = "";
    dateError.textContent = "";
    transactionDate.value = new Date().toISOString().split("T")[0];
}

function refreshUI() {
    updateHeroAndSafeAllowance();
    renderDueBillStrip();
    renderTransactions();
    renderRecurringSection();
    renderBudgets();
    renderCharts();
    renderMonthlyReport(reportMonthSelector.value);
}

// Split Rupee Whole + Paise Hero Display + Safe-to-Spend Progress Bar
function updateHeroAndSafeAllowance() {
    const { totalBalance: netTotal, walletBalances } = computePassbookState(transactions);

    // Update account selector labels with live balances
    walletFilterSelect.options[0].text = `All Accounts (${formatCurrency(netTotal, true)})`;
    walletFilterSelect.options[1].text = `UPI / Bank (${formatCurrency(walletBalances["UPI / Bank"] || 0, true)})`;
    walletFilterSelect.options[2].text = `Cash (${formatCurrency(walletBalances["Cash"] || 0, true)})`;
    walletFilterSelect.options[3].text = `Savings (${formatCurrency(walletBalances["Savings"] || 0, true)})`;

    const displayedBalance = activeWalletFilter === "all" ? netTotal : (walletBalances[activeWalletFilter] || 0);
    const absVal = Math.abs(displayedBalance);
    const wholePart = Math.floor(absVal).toLocaleString("en-IN");
    const paisePart = (absVal % 1).toFixed(2).substring(1); // ".00"

    balWhole.textContent = `${displayedBalance < 0 ? "−" : ""}₹${wholePart}`;
    balPaise.textContent = paisePart;
    totalBalanceDisplay.classList.toggle("negative", displayedBalance < 0);

    safeFloorText.textContent = formatCurrency(minSafeBalance, true);

    // Analytics KPIs
    const inc = transactions.filter(t => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
    const exp = transactions.filter(t => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
    totalIncome.textContent = formatCurrency(inc);
    totalExpense.textContent = formatCurrency(exp);
    txCountBadge.textContent = transactions.length;
    const rate = inc > 0 ? Math.max(0, Math.round(((inc - exp) / inc) * 100)) : 0;
    analyticsSavingsRate.textContent = `${rate}%`;

    // Safe-to-Spend Daily Allowance
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}`;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysLeft = Math.max(1, daysInMonth - now.getDate() + 1);

    const totalBudgetCap = Object.values(budgets).reduce((s, v) => s + Number(v), 0);
    const catSpend = {};
    transactions
        .filter(t => t.type === "expense" && t.date.startsWith(monthPrefix))
        .forEach(t => {
            catSpend[t.category] = (catSpend[t.category] || 0) + Number(t.amount);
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

// Single Compact 1-Tap Due Bill Strip
let activeStripBillId = null;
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
        wallet: bill.wallet || "UPI / Bank",
        category: bill.category || "Bills",
        date: new Date().toISOString().split("T")[0],
        note: "Recurring monthly bill",
        createdAt: Date.now()
    });

    saveData();
    refreshUI();
    showToast(`Paid ${bill.title} (${formatCurrency(bill.amount, true)})`);
}

function renderDueBillStrip() {
    const monthPrefix = getCurrentMonthPrefix();
    const unpaid = recurringBills
        .filter(b => !(b.paidMonths || []).includes(monthPrefix))
        .sort((a, b) => a.dueDay - b.dueDay);

    if (unpaid.length > 0) {
        dueBillsNavBadge.textContent = unpaid.length;
        dueBillsNavBadge.classList.remove("hidden");

        const nextBill = unpaid[0];
        activeStripBillId = nextBill.id;
        dueBillTitle.textContent = nextBill.title;
        const extra = unpaid.length > 1 ? ` • +${unpaid.length - 1} more` : "";
        dueBillMeta.textContent = `${formatCurrency(nextBill.amount, true)} • due ${nextBill.dueDay}th${extra}`;
        dueBillStrip.classList.remove("hidden");
    } else {
        dueBillsNavBadge.classList.add("hidden");
        dueBillStrip.classList.add("hidden");
        activeStripBillId = null;
    }
}

dueBillPayBtn?.addEventListener("click", () => {
    if (activeStripBillId) markRecurringPaid(activeStripBillId);
});

function renderRecurringSection() {
    const monthPrefix = getCurrentMonthPrefix();
    recMonthLabel.textContent = new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" });
    recurringTotalMonthly.textContent = formatCurrency(recurringBills.reduce((s, b) => s + Number(b.amount), 0), true);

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
                    <div class="pb-title">${escapeHtml(bill.title)}</div>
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

// Quiet, Borderless Passbook List with Tap-to-Expand Edit/Delete
function renderTransactions() {
    const query = searchTransactions.value.toLowerCase().trim();
    const cat = filterCategory.value;
    const order = sortBy.value;

    const { trailMap } = computePassbookState(transactions);

    let filtered = transactions.filter(t => {
        const matchesWallet = activeWalletFilter === "all"
            || t.wallet === activeWalletFilter
            || (t.type === "transfer" && t.toWallet === activeWalletFilter);
        const matchesQuery =
            t.title.toLowerCase().includes(query) ||
            t.category.toLowerCase().includes(query) ||
            (t.wallet && t.wallet.toLowerCase().includes(query)) ||
            (t.note && t.note.toLowerCase().includes(query));
        const matchesType = activeTypeFilter === "all" || t.type === activeTypeFilter;
        const matchesCat = cat === "all" || t.category === cat;

        return matchesWallet && matchesQuery && matchesType && matchesCat;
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
        transactionList.innerHTML = `<div class="empty-state-clean">No passbook entries yet. Tap <strong>+</strong> below to log your first transaction.</div>`;
        return;
    }

    // Daily closing balances
    const dailyClosingMap = new Map();
    [...transactions]
        .sort((a, b) => (trailMap.get(a.id)?.chronoIndex ?? 0) - (trailMap.get(b.id)?.chronoIndex ?? 0))
        .forEach(tx => {
            const tr = trailMap.get(tx.id);
            if (!tr) return;
            dailyClosingMap.set(tx.date, activeWalletFilter === "all" ? tr.afterTotal : tr.afterWallet);
        });

    let lastDateHeader = null;

    filtered.forEach(item => {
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

        const isBelowFloor = minSafeBalance > 0 && afterBal < minSafeBalance && item.type === "expense";
        const icon = CATEGORY_ICONS[item.category] || '💸';
        const sign = item.type === "income" ? "+" : (item.type === "expense" ? "−" : "");
        const walletSub = item.type === "transfer" ? `${item.wallet} → ${item.toWallet}` : (item.wallet || "UPI / Bank");
        const isExpanded = expandedTxId === item.id;

        const el = document.createElement("div");
        el.className = "passbook-item";
        el.innerHTML = `
            <div class="pb-main-tap">
                <div class="pb-left">
                    <div class="pb-avatar">${icon}</div>
                    <div class="pb-text">
                        <div class="pb-title">${escapeHtml(item.title)}</div>
                        <div class="pb-sub">${escapeHtml(walletSub)} • ${escapeHtml(item.category)}</div>
                    </div>
                </div>
                <div class="pb-right">
                    <div class="pb-amount ${item.type}">${sign}${formatCurrency(item.amount)}</div>
                    <div class="pb-trail ${isBelowFloor ? 'warn' : ''}">${formatCurrency(prevBal, true)} → ${formatCurrency(afterBal, true)}</div>
                </div>
            </div>
            <div class="pb-expand-drawer ${isExpanded ? '' : 'hidden'}">
                <span>${item.note ? escapeHtml(item.note) : item.date}</span>
                <div class="pb-expand-actions">
                    <button type="button" class="pb-act-btn edit-act">Edit</button>
                    <button type="button" class="pb-act-btn danger del-act">Delete</button>
                </div>
            </div>
        `;

        el.querySelector(".pb-main-tap").addEventListener("click", () => {
            expandedTxId = expandedTxId === item.id ? null : item.id;
            renderTransactions();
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

// Budgets
function renderBudgets() {
    budgetBarsList.innerHTML = "";
    const monthPrefix = getCurrentMonthPrefix();
    const monthlySpend = {};
    transactions
        .filter(t => t.type === "expense" && t.date.startsWith(monthPrefix))
        .forEach(t => {
            monthlySpend[t.category] = (monthlySpend[t.category] || 0) + Number(t.amount);
        });

    Object.keys(budgets).forEach(cat => {
        const spent = monthlySpend[cat] || 0;
        const limit = budgets[cat];
        const pct = Math.min(100, Math.round((spent / limit) * 100));
        const rem = limit - spent;
        const barColor = rem < 0 ? 'var(--expense)' : 'var(--lime)';

        const tile = document.createElement("div");
        tile.className = "budget-tile";
        tile.innerHTML = `
            <div class="bt-top">
                <span>${CATEGORY_ICONS[cat] || ''} ${cat}</span>
                <span>${formatCurrency(spent, true)} / ${formatCurrency(limit, true)}</span>
            </div>
            <div class="ss-track"><div class="ss-fill" style="width:${pct}%;background:${barColor}"></div></div>
            <div class="bt-foot">
                <span>${pct}% used</span>
                <span>${rem < 0 ? `Over ${formatCurrency(Math.abs(rem), true)}` : `${formatCurrency(rem, true)} left`}</span>
            </div>
        `;
        budgetBarsList.appendChild(tile);
    });
}

// Charts
function renderCharts() {
    if (typeof Chart === 'undefined') return;

    const categoryTotals = {};
    transactions.filter(t => t.type === "expense").forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });

    if (categoryDonutChart) categoryDonutChart.destroy();
    const donutCtx = document.getElementById("categoryDonutChart")?.getContext("2d");
    if (donutCtx) {
        const labels = Object.keys(categoryTotals);
        const data = Object.values(categoryTotals);
        categoryDonutChart = new Chart(donutCtx, {
            type: 'doughnut',
            data: {
                labels: labels.length ? labels : ['No Expenses'],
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
        if (t.type === "expense") monthMap[m].expense += Number(t.amount);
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
                    { label: 'Income', data: sortedMonths.map(m => monthMap[m].income), backgroundColor: '#34D399', borderRadius: 6 },
                    { label: 'Expense', data: sortedMonths.map(m => monthMap[m].expense), backgroundColor: '#F87171', borderRadius: 6 }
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
    transactions
        .filter(t => t.type === "expense")
        .sort((a, b) => a.date.localeCompare(b.date))
        .forEach(t => {
            timelineTotals[t.date] = (timelineTotals[t.date] || 0) + Number(t.amount);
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
                    label: 'Daily Spend (₹)',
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

// Monthly Audit
function renderMonthlyReport(selectedMonth) {
    if (!selectedMonth) return;
    const currentMonthTx = transactions.filter(t => t.date.startsWith(selectedMonth));
    const inc = currentMonthTx.filter(t => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
    const exp = currentMonthTx.filter(t => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
    const net = inc - exp;

    repIncome.textContent = formatCurrency(inc, true);
    repExpense.textContent = formatCurrency(exp, true);
    repNet.textContent = formatCurrency(net, true);
    repNet.style.color = net < 0 ? 'var(--expense)' : 'var(--income)';

    const catMap = {};
    currentMonthTx.filter(t => t.type === "expense").forEach(t => {
        catMap[t.category] = (catMap[t.category] || 0) + Number(t.amount);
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
        .filter(t => t.type === "expense" && t.date.startsWith(prevMonthStr))
        .reduce((s, t) => s + Number(t.amount), 0);

    let diffText = "No expense data in previous month";
    if (prevExp > 0) {
        const delta = ((exp - prevExp) / prevExp) * 100;
        const higher = delta > 0;
        diffText = `${Math.abs(delta).toFixed(1)}% ${higher ? 'more' : 'less'} than ${prevMonthStr}`;
    }

    repComparisonDetails.innerHTML = `
        <div class="list-card-row"><span>Outflow vs Last Month</span><strong>${diffText}</strong></div>
        <div class="list-card-row"><span>Passbook Entries Audited</span><strong>${currentMonthTx.length} entries</strong></div>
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
        "Date", "Title", "Wallet", "To Wallet", "Category", "Type",
        "Amount (INR)", "Wallet Prev Bal", "Wallet After Bal", "Total Prev Bal", "Total After Bal", "Note"
    ];
    const rows = ordered.map(tx => {
        const tr = trailMap.get(tx.id);
        return [
            tx.date,
            `"${(tx.title || "").replace(/"/g, '""')}"`,
            tx.wallet || "UPI / Bank",
            tx.toWallet || "",
            tx.category,
            tx.type,
            Number(tx.amount).toFixed(2),
            tr.prevWallet.toFixed(2),
            tr.afterWallet.toFixed(2),
            tr.prevTotal.toFixed(2),
            tr.afterTotal.toFixed(2),
            `"${(tx.note || "").replace(/"/g, '""')}"`
        ].join(",");
    });

    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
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

    transactions = [
        { id: generateId(), title: "Freelance UI Milestone", amount: 18500, type: "income", wallet: "UPI / Bank", category: "Salary", date: fmt(5), note: "Client milestone", createdAt: Date.now() - 600000 },
        { id: generateId(), title: "ATM Cash Withdrawal", amount: 2500, type: "transfer", wallet: "UPI / Bank", toWallet: "Cash", category: "Transfer", date: fmt(4), note: "Pocket cash", createdAt: Date.now() - 500000 },
        { id: generateId(), title: "Move to Savings", amount: 5000, type: "transfer", wallet: "UPI / Bank", toWallet: "Savings", category: "Transfer", date: fmt(3), note: "Emergency fund", createdAt: Date.now() - 400000 },
        { id: generateId(), title: "Auto & Metro Card", amount: 320, type: "expense", wallet: "Cash", category: "Travel", date: fmt(2), note: "College commute", createdAt: Date.now() - 300000 },
        { id: generateId(), title: "Zomato Dinner Order", amount: 540, type: "expense", wallet: "UPI / Bank", category: "Food", date: fmt(1), note: "UPI QR", createdAt: Date.now() - 200000 },
        { id: generateId(), title: "Cold Coffee & Snacks", amount: 180, type: "expense", wallet: "Cash", category: "Food", date: fmt(0), note: "Canteen", createdAt: Date.now() - 100000 }
    ];

    recurringBills = [
        { id: "rec_pg", title: "PG Rent", amount: 6500, dueDay: 5, category: "Bills", wallet: "UPI / Bank", paidMonths: [] },
        { id: "rec_wifi", title: "Wi-Fi Broadband", amount: 599, dueDay: 12, category: "Bills", wallet: "UPI / Bank", paidMonths: [] },
        { id: "rec_sub", title: "Spotify / YT Student", amount: 119, dueDay: 18, category: "Subscriptions", wallet: "UPI / Bank", paidMonths: [] }
    ];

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
