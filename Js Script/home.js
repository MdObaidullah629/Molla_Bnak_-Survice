// ১. লগআউট লজিক
document.getElementById('logout-btn').addEventListener('click', function() {
    window.location.href = "index.html"; 
});

// ২. সেকশন টগল লজিক (বাটন ক্লিক করলে নির্দিষ্ট ফর্ম দেখাবে)

// Add Money বাটন ক্লিক করলে
document.getElementById('show-add-money').addEventListener('click', function() {
    showSectionById('add-money-section');
});

// Cashout বাটন ক্লিক করলে
document.getElementById('show-cashout').addEventListener('click', function() {
    showSectionById('cashout-section');
});

// ৩. অ্যাড মানি মেইন লজিক
document.getElementById('btn-add-money-final').addEventListener('click', function(event) {
    event.preventDefault();

    const amount = document.getElementById('input-add-amount').value;
    const pin = document.getElementById('input-bank-pin').value;

    if(pin === '1234') {
        const balanceElement = document.getElementById('account-balance');
        const currentBalance = parseFloat(balanceElement.innerText);
        const addAmount = parseFloat(amount);

        if(!isNaN(addAmount) && addAmount > 0) {
            balanceElement.innerText = currentBalance + addAmount;
            
            // --- এই লাইনটি আমি যোগ করেছি ---
            addToHistory("Money Added", addAmount); 
            // -----------------------------

            alert("Money Added Successfully!");
            
            // ফর্ম ক্লিয়ার ও হাইড করা
            document.getElementById('input-add-amount').value = '';
            document.getElementById('input-bank-pin').value = '';
            document.getElementById('add-money-section').classList.add('hidden');
        } else {
            alert("Invalid Amount!");
        }
    } else {
        alert("Wrong PIN!");
    }
});

// ৪. ক্যাশআউট মেইন লজিক
document.getElementById('btn-cashout-final').addEventListener('click', function(event) {
    event.preventDefault();

    const amount = document.getElementById('input-cashout-amount').value;
    const pin = document.getElementById('input-cashout-pin').value;

    if(pin === '1234') {
        const balanceElement = document.getElementById('account-balance');
        const currentBalance = parseFloat(balanceElement.innerText);
        const cashoutAmount = parseFloat(amount);

        if(!isNaN(cashoutAmount) && cashoutAmount > 0) {
            if(cashoutAmount <= currentBalance) {
                balanceElement.innerText = (currentBalance - cashoutAmount).toFixed(2);
                
                // --- এই লাইনটি এখানে যোগ করা হলো ---
                addToHistory("Cash Out", cashoutAmount);
                // ---------------------------------

                alert("Cashout Successful!");

                // ফর্ম ক্লিয়ার ও হাইড করা
                document.getElementById('input-cashout-amount').value = '';
                document.getElementById('input-cashout-pin').value = '';
                document.getElementById('cashout-section').classList.add('hidden');
            } else {
                alert("Insufficient Balance!");
            }
        } else {
            alert("Invalid Amount!");
        }
    } else {
        alert("Wrong PIN!");
    }
});

// ৫. কমন ফাংশন: সেকশন টগল করার জন্য
function showSectionById(id) {
    // প্রথমে সব সেকশন হাইড করা (ভবিষ্যতে আরও সেকশন যোগ করলে কাজে লাগবে)
    document.getElementById('add-money-section').classList.add('hidden');
    document.getElementById('cashout-section').classList.add('hidden');
    
    // যে আইডিটি প্যারামিটার হিসেবে আসবে শুধু সেটি দেখাবে
    document.getElementById(id).classList.remove('hidden');
}

// ১. বাটন ক্লিক করে সেকশন দেখানোর লজিক
document.getElementById('show-transfer-money').addEventListener('click', function() {
    showSectionById('transfer-section');
});
document.getElementById('show-get-bonus').addEventListener('click', function() {
    showSectionById('bonus-section');
});
document.getElementById('show-pay-bill').addEventListener('click', function() {
    showSectionById('pay-bill-section');
});
document.getElementById('show-tarnsaction').addEventListener('click', function() {
    showSectionById('transaction-section');
});

// ২. সেকশন দেখানোর কমন ফাংশন (Updated)
function showSectionById(id) {
    const sections = ['add-money-section', 'cashout-section', 'transfer-section', 'bonus-section', 'pay-bill-section', 'transaction-section'];
    sections.forEach(sec => document.getElementById(sec).classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

// ৩. ট্রানজেকশন হিস্টোরি আপডেট করার ফাংশন
function addToHistory(type, amount) {
    const container = document.getElementById('transaction-container');
    // প্রথমবার "No transactions" মেসেজটি সরিয়ে ফেলা
    if(container.innerHTML.includes('No transactions yet')) container.innerHTML = '';
    
    const div = document.createElement('div');
    div.className = "flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100";
    div.innerHTML = `
        <div>
            <p class="text-sm font-bold text-neutral">${type}</p>
            <p class="text-[10px] text-gray-400">${new Date().toLocaleString()}</p>
        </div>
        <p class="font-bold ${type.includes('Added') || type.includes('Bonus') ? 'text-green-500' : 'text-red-500'}">
            ${type.includes('Added') || type.includes('Bonus') ? '+' : '-'}$${amount}
        </p>
    `;
    container.insertBefore(div, container.firstChild); // নতুন ট্রানজেকশন উপরে দেখাবে
}

// ৪. বোনাস লজিক (কুপন: PAYOO2026)
document.getElementById('btn-bonus-final').addEventListener('click', function() {
    const coupon = document.getElementById('input-coupon').value;
    if(coupon === 'PAYOO2026') {
        const balanceElement = document.getElementById('account-balance');
        balanceElement.innerText = parseFloat(balanceElement.innerText) + 100;
        addToHistory("Get Bonus", 100);
        alert("Congratulations! $100 bonus added.");
        document.getElementById('input-coupon').value = '';
    } else {
        alert("Invalid Coupon Code!");
    }
});

// ৫. ট্রান্সফার মানি লজিক
document.getElementById('btn-transfer-final').addEventListener('click', function(e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('input-transfer-amount').value);
    const pin = document.getElementById('input-transfer-pin').value;
    const balanceElement = document.getElementById('account-balance');
    const currentBalance = parseFloat(balanceElement.innerText);

    if(pin === '1234' && amount > 0 && amount <= currentBalance) {
        balanceElement.innerText = currentBalance - amount;
        addToHistory("Transfer Money", amount);
        alert("Transfer Successful!");
        showSectionById('transaction-section'); // সরাসরি ট্রানজেকশন পেজে নিয়ে যাবে
    } else {
        alert("Transfer Failed! Check Balance or PIN.");
    }
});

function addToHistory(type, amount) {
    const container = document.getElementById('transaction-container');
    
    // প্রথমবার "No transactions yet" লেখাটি সরিয়ে ফেলার জন্য
    if (container.innerText.includes('No transactions yet')) {
        container.innerHTML = '';
    }

    // একটি নতুন ডিভ (Div) তৈরি করা ট্রানজেকশনের জন্য
    const div = document.createElement('div');
    div.className = "flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100 shadow-sm";
    
    // আইটেমটি পজিটিভ না নেগেটিভ তার উপর ভিত্তি করে কালার সেট করা
    const isPositive = type.includes('Added') || type.includes('Bonus');
    const colorClass = isPositive ? 'text-green-500' : 'text-red-500';
    const symbol = isPositive ? '+' : '-';

    div.innerHTML = `
        <div>
            <p class="text-sm font-bold text-neutral">${type}</p>
            <p class="text-[10px] text-gray-400">${new Date().toLocaleTimeString()}</p>
        </div>
        <p class="font-black ${colorClass}">${symbol}$${amount}</p>
    `;

    // নতুন ট্রানজেকশন সবার উপরে দেখাবে
    container.insertBefore(div, container.firstChild);
}