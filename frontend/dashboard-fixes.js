(() => {
    const supportResources = [
        {
            title: 'Consignment Guide',
            type: 'Guide',
            content: 'Our consignment model helps you test local demand with lower risk. First orders get launch pricing, and repeat orders continue at wholesale rates.'
        },
        {
            title: 'Payment Methods',
            type: 'FAQ',
            content: 'We support UPI, cards, and net banking through secure checkout flows.'
        },
        {
            title: 'Return Policy',
            type: 'Policy',
            content: 'Damaged, expired, or incorrect items can be reported within 48 hours of delivery through the support center.'
        },
        {
            title: 'Bulk Order Discounts',
            type: 'Offer',
            content: 'High-volume orders may qualify for additional pricing support. Contact Early Bird support for a custom quote.'
        },
        {
            title: 'Shipping Timelines',
            type: 'Shipping',
            content: 'Standard delivery usually takes 3 to 5 business days in major cities and 7 to 10 business days in rural areas.'
        },
        {
            title: 'Account Verification',
            type: 'Account',
            content: 'Verified businesses can unlock higher order limits and credit options by uploading business documents in the profile section.'
        }
    ];

    function money(value) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(Number(value || 0));
    }

    function totals() {
        return typeof calculateCheckoutTotals === 'function'
            ? calculateCheckoutTotals()
            : {
                checkoutSubtotal: 0,
                discount: 0,
                tax: 0,
                shipping: 0,
                total: 0,
                itemCount: 0
            };
    }

    function getSelectedPaymentMethod() {
        return document.querySelector('input[name="payMethod"]:checked')?.value || 'upi';
    }

    window.formatMoney = money;

    loadPaymentHistory = function loadPaymentHistory() {
        const body = document.getElementById('paymentHistoryBody');
        if (!body) return;

        const demoHistory = [
            { id: 'TXN12345', date: '2026-04-10', amount: 1250, status: 'Completed' },
            { id: 'TXN12346', date: '2026-04-05', amount: 800.5, status: 'Pending' },
            { id: 'TXN12347', date: '2026-03-28', amount: 3500, status: 'Completed' }
        ];

        body.innerHTML = demoHistory.map((txn) => `
            <tr>
                <td class="py-3">${txn.id}</td>
                <td class="py-3">${txn.date}</td>
                <td class="py-3 font-semibold">${money(txn.amount)}</td>
                <td class="py-3">
                    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${txn.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}">
                        ${txn.status}
                    </span>
                </td>
            </tr>
        `).join('') || '<tr><td colspan="4" class="py-8 text-center text-gray-500">No transaction history found</td></tr>';
    };

    getBillingAddressText = function getBillingAddressText() {
        const address = document.getElementById('billingAddress')?.value.trim() || '';
        const city = document.getElementById('billingCity')?.value.trim() || '';
        const state = document.getElementById('billingState')?.value.trim() || '';
        const pincode = document.getElementById('billingPincode')?.value.trim() || '';
        const country = document.getElementById('billingCountry')?.value.trim() || '';
        return [address, city, state, pincode, country].filter(Boolean).join(', ');
    };

    generateUPIQRCode = function generateUPIQRCode(amount) {
        const qrContainer = document.getElementById('qrcode');
        const upiId = document.getElementById('upiId')?.value.trim() || 'earlybird@upi';
        if (!qrContainer) return;

        const encodedUri = encodeURIComponent(`upi://pay?pa=${upiId}&pn=Early Bird&am=${Number(amount || 0).toFixed(2)}&cu=INR`);
        qrContainer.innerHTML = `
            <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodedUri}"
                alt="UPI QR Code"
                class="w-40 h-40 object-contain"
            >
        `;
    };

    updatePaymentMethodUI = function updatePaymentMethodUI() {
        const method = getSelectedPaymentMethod();
        const upiFields = document.getElementById('upiFields');
        const cardFields = document.getElementById('cardFields');
        const paypalFields = document.getElementById('paypalFields');
        const upiQrContainer = document.getElementById('upiQrContainer');

        if (upiFields) upiFields.classList.toggle('hidden', method !== 'upi');
        if (cardFields) cardFields.classList.toggle('hidden', method !== 'card');
        if (paypalFields) paypalFields.classList.toggle('hidden', method !== 'paypal');
        if (upiQrContainer) upiQrContainer.classList.toggle('hidden', method !== 'upi');

        if (method === 'upi' && Array.isArray(cart) && cart.length > 0) {
            generateUPIQRCode(totals().total);
        }
    };

    validateBillingAddress = function validateBillingAddress() {
        const requiredIds = ['billingAddress', 'billingCity', 'billingState', 'billingPincode', 'billingCountry'];
        const missing = requiredIds.some((id) => !document.getElementById(id)?.value.trim());

        if (missing) {
            showToast?.('Please complete the billing address.', 'error');
            return false;
        }

        return true;
    };

    validatePaymentDetails = function validatePaymentDetails() {
        const method = getSelectedPaymentMethod();

        if (!validateBillingAddress()) {
            return false;
        }

        if (method === 'upi') {
            const upiId = document.getElementById('upiId')?.value.trim() || '';
            if (!/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(upiId)) {
                showToast?.('Please enter a valid UPI ID.', 'error');
                return false;
            }
        }

        if (method === 'card') {
            const cardNumber = (document.getElementById('cardNumber')?.value || '').replace(/\s+/g, '');
            const cardExpiry = document.getElementById('cardExpiry')?.value.trim() || '';
            const cardCvv = document.getElementById('cardCvv')?.value.trim() || '';
            const cardName = document.getElementById('cardName')?.value.trim() || '';

            if (!/^\d{16}$/.test(cardNumber)) {
                showToast?.('Please enter a valid 16-digit card number.', 'error');
                return false;
            }

            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
                showToast?.('Please enter card expiry in MM/YY format.', 'error');
                return false;
            }

            if (!/^\d{3,4}$/.test(cardCvv)) {
                showToast?.('Please enter a valid CVV.', 'error');
                return false;
            }

            if (!cardName) {
                showToast?.('Please enter the name on the card.', 'error');
                return false;
            }
        }

        if (method === 'paypal') {
            const paypalEmail = document.getElementById('paypalEmail')?.value.trim() || '';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypalEmail)) {
                showToast?.('Please enter a valid PayPal email.', 'error');
                return false;
            }
        }

        const isHttps = window.location.protocol === 'https:';
        const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname) || window.location.protocol === 'file:';
        if (!isHttps && !isLocalHost) {
            showToast?.('Payment capture requires HTTPS in production.', 'error');
            return false;
        }

        return true;
    };

    updateCartDisplay = function updateCartDisplay() {
        const cartItemsDiv = document.getElementById('cartItems');
        const cartBadge = document.getElementById('cartBadge');
        const subtotalSpan = document.getElementById('cartSubtotal');
        const taxSpan = document.getElementById('cartTax');
        const discountSpan = document.getElementById('cartDiscount');
        const shippingSpan = document.getElementById('cartShipping');
        const totalSpan = document.getElementById('cartTotal');
        const totalSaved = document.getElementById('totalSaved');
        const progressBar = document.getElementById('savingsProgress');
        const summary = totals();

        if (cartBadge) cartBadge.textContent = String(summary.itemCount);
        const overviewCartCount = document.getElementById('overviewCartCount');
        if (overviewCartCount) overviewCartCount.textContent = String(summary.itemCount);

        if (!cartItemsDiv || !subtotalSpan || !discountSpan || !totalSpan) return;

        if (!Array.isArray(cart) || cart.length === 0) {
            cartItemsDiv.innerHTML = '<div class="p-12 text-center text-gray-500"><i class="ri-shopping-cart-line text-5xl mb-3"></i><p>Your cart is empty</p></div>';
            subtotalSpan.textContent = money(0);
            if (taxSpan) taxSpan.textContent = money(0);
            discountSpan.textContent = `-${money(0)}`;
            if (shippingSpan) shippingSpan.textContent = money(0);
            totalSpan.textContent = money(0);
            if (totalSaved) totalSaved.textContent = money(0);
            if (progressBar) progressBar.style.width = '0%';
            return;
        }

        cartItemsDiv.innerHTML = `<div class="divide-y">${cart.map((item, index) => {
            const unitPrice = typeof getUnitCheckoutPrice === 'function' ? getUnitCheckoutPrice(item) : Number(item.price || 0);
            const itemTotal = unitPrice * item.quantity;
            const imgUrl = item.img || 'https://placehold.co/100x100?text=Product';
            return `
                <div class="p-4 flex items-center gap-4">
                    <img src="${imgUrl}" class="w-16 h-16 object-cover rounded-lg border flex-shrink-0" onerror="this.src='https://placehold.co/100x100?text=Product'">
                    <div class="flex-1 min-w-0">
                        <p class="font-semibold text-gray-800 truncate">${item.name}</p>
                        <p class="text-sm text-gray-500">Quantity: ${item.quantity} x ${money(unitPrice)}</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="font-bold text-orange-600 whitespace-nowrap">${money(itemTotal)}</span>
                        <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 p-1 transition" title="Remove item">
                            <i class="ri-delete-bin-line"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('')}</div>`;

        subtotalSpan.textContent = money(summary.checkoutSubtotal);
        if (taxSpan) taxSpan.textContent = money(summary.tax);
        discountSpan.textContent = `-${money(summary.discount)}`;
        if (shippingSpan) shippingSpan.textContent = summary.shipping === 0 ? 'Free' : money(summary.shipping);
        totalSpan.textContent = money(summary.total);
        if (totalSaved) totalSaved.textContent = money(summary.discount);
        if (progressBar) progressBar.style.width = `${Math.min(100, (summary.discount / 5000) * 100)}%`;
    };

    window.removeFromCart = function removeFromCart(index) {
        if (!Array.isArray(cart)) return;
        cart.splice(index, 1);
        persistCartState?.();
        updateCartDisplay();
        showToast?.('Item removed from cart.', 'info');
    };

    window.goToPayment = function goToPayment() {
        if (!Array.isArray(cart) || cart.length === 0) {
            showToast?.('Add products before opening checkout.', 'error');
            showSection?.('products');
            return;
        }

        showSection?.('payment');
    };

    checkout = async function checkout() {
        if (!Array.isArray(cart) || cart.length === 0) {
            showToast?.('Your cart is empty.', 'error');
            return false;
        }

        const items = cart.map((item) => ({ product_id: item.id, quantity: item.quantity }));

        try {
            const response = await fetch(`${API_URL}/orders/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify({
                    items,
                    delivery_address: getBillingAddressText() || 'Business Address'
                })
            });

            const data = await response.json();
            if (!response.ok) {
                showToast?.(data.error || 'Checkout failed.', 'error');
                return false;
            }

            showToast?.(data.message || 'Order placed successfully.', 'success');
            cart = [];
            persistCartState?.();
            updateCartDisplay();
            await loadDashboardStats?.();
            await loadOrders?.();
            showSection?.('orders');
            return true;
        } catch (error) {
            showToast?.('Checkout failed. Please try again.', 'error');
            return false;
        }
    };

    window.updatePaymentSummary = function updatePaymentSummary() {
        const summary = totals();
        const paySubtotal = document.getElementById('paySubtotal');
        const payTax = document.getElementById('payTax');
        const payDiscount = document.getElementById('payDiscount');
        const payShipping = document.getElementById('payShipping');
        const payTotal = document.getElementById('payTotal');

        if (paySubtotal) paySubtotal.innerText = money(summary.checkoutSubtotal);
        if (payTax) payTax.innerText = money(summary.tax);
        if (payDiscount) payDiscount.innerText = `-${money(summary.discount)}`;
        if (payShipping) payShipping.innerText = (summary.shipping === 0 && cart.length > 0) ? 'Free' : money(summary.shipping);
        if (payTotal) payTotal.innerText = money(summary.total);

        loadPaymentHistory();
        updatePaymentMethodUI();
    };

    showSection = function showSection(section, e = null) {
        if ((section === 'cart' || section === 'payment') && (!Array.isArray(cart) || cart.length === 0)) {
            showToast?.('Add products before continuing.', 'info');
            section = 'products';
        }

        document.querySelectorAll('.section').forEach((el) => el.classList.add('hidden'));
        const target = document.getElementById(`${section}Section`);
        if (target) target.classList.remove('hidden');

        document.querySelectorAll('.sidebar-item').forEach((item) => item.classList.remove('active'));
        if (e?.currentTarget) e.currentTarget.classList.add('active');

        if (section === 'orders') loadOrders?.();
        if (section === 'support') initResourceCenter?.();
        if (['cart', 'analytics', 'support'].includes(section)) initAssistantModules?.();
        if (section === 'cart') updateCartDisplay();
        if (section === 'payment') {
            requestAnimationFrame(() => window.updatePaymentSummary());
        }
    };

    window.processPayment = async function processPayment() {
        const btn = document.getElementById('payNowBtn');
        if (!btn) return;

        if (!Array.isArray(cart) || cart.length === 0) {
            showToast?.('Your cart is empty.', 'error');
            showSection?.('products');
            return;
        }

        if (!validatePaymentDetails()) {
            btn.classList.add('shake-error');
            setTimeout(() => btn.classList.remove('shake-error'), 500);
            return;
        }

        const originalHTML = btn.innerHTML;
        try {
            btn.disabled = true;
            btn.innerHTML = '<i class="ri-loader-4-line animate-spin mr-2"></i> Processing...';
            await new Promise((resolve) => setTimeout(resolve, 1200));
            await checkout();
        } finally {
            if (!document.getElementById('paymentSection')?.classList.contains('hidden')) {
                btn.innerHTML = originalHTML;
                btn.disabled = false;
            }
        }
    };

    initResourceCenter = function initResourceCenter() {
        const list = document.getElementById('resourceList');
        const search = document.getElementById('resourceSearch');
        if (!list || !search) return;

        const render = (term = '') => {
            const filtered = supportResources.filter((resource) =>
                resource.title.toLowerCase().includes(term.toLowerCase()) ||
                resource.type.toLowerCase().includes(term.toLowerCase())
            );

            if (filtered.length === 0) {
                list.innerHTML = '<p class="text-xs text-center text-gray-400 py-4 italic">No matching guides found</p>';
                return;
            }

            list.innerHTML = filtered.map((resource, index) => `
                <div class="resource-item flex items-center justify-between p-2 hover:bg-orange-50 rounded-lg cursor-pointer transition border border-transparent hover:border-orange-100" data-index="${index}">
                    <div class="flex items-center gap-2">
                        <i class="ri-file-text-line text-orange-500"></i>
                        <span class="text-sm font-medium text-gray-700">${resource.title}</span>
                    </div>
                    <span class="text-[9px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 uppercase font-bold tracking-wider">${resource.type}</span>
                </div>
            `).join('');

            list.querySelectorAll('.resource-item').forEach((item) => {
                const resource = filtered[Number(item.dataset.index)];
                item.onclick = () => openResourceModal(resource.title, resource.content);
            });
        };

        search.oninput = (e) => render(e.target.value);
        render(search.value || '');
    };

    openResourceModal = function openResourceModal(title, content) {
        const modal = document.getElementById('resourceModal');
        const modalTitle = document.getElementById('resourceModalTitle');
        const modalContent = document.getElementById('resourceModalContent');
        if (!modal || !modalTitle || !modalContent) return;

        modalTitle.innerText = title;
        modalContent.innerText = content;
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
    };

    window.closeResourceModal = function closeResourceModal() {
        const modal = document.getElementById('resourceModal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.style.display = 'none';
    };

    initAssistantModules = function initAssistantModules() {
        const assistants = {
            'cart-support': `
                <div class="p-4 bg-orange-50 rounded-xl mb-3 text-xs">
                    <p class="font-bold text-orange-800 mb-1">Cart Tip</p>
                    <p class="text-orange-700 leading-relaxed">Your launch pricing is already reflected in the cart. Add more stock before checkout to improve savings.</p>
                </div>
                <div class="space-y-2">
                    <button class="w-full text-left p-2 hover:bg-gray-50 rounded text-xs border border-gray-100 flex justify-between items-center" onclick="showToast('Estimated delivery: 3-5 business days.', 'info')"><span>Delivery timeline</span> <i class="ri-arrow-right-s-line"></i></button>
                    <button class="w-full text-left p-2 hover:bg-gray-50 rounded text-xs border border-gray-100 flex justify-between items-center" onclick="showToast('We accept UPI, cards, and net banking.', 'info')"><span>Payment methods</span> <i class="ri-arrow-right-s-line"></i></button>
                </div>
            `,
            'analytics-support': `
                <div class="p-4 bg-indigo-50 rounded-xl mb-3 text-xs">
                    <p class="font-bold text-indigo-800 mb-1">Market Insight</p>
                    <p class="text-indigo-700 leading-relaxed">Snacks and daily essentials are performing well this month. Consider restocking fast-moving categories first.</p>
                </div>
                <div class="space-y-2">
                    <button class="w-full text-left p-2 hover:bg-gray-50 rounded text-xs border border-gray-100 flex justify-between items-center" onclick="showToast('Report generation started.', 'success')"><span>Export report</span> <i class="ri-download-2-line"></i></button>
                    <button class="w-full text-left p-2 hover:bg-gray-50 rounded text-xs border border-gray-100 flex justify-between items-center" onclick="openResourceModal('Savings Logic', 'Savings are calculated from the difference between standard wholesale pricing and your current launch or offer pricing.')"><span>How savings work</span> <i class="ri-question-line"></i></button>
                </div>
            `
        };

        document.querySelectorAll('[data-chatbot-embed]').forEach((el) => {
            const type = el.getAttribute('data-chatbot-embed');
            if (type !== 'support' && assistants[type] && !el.innerHTML.trim()) {
                el.innerHTML = assistants[type];
            }
        });
    };

    document.addEventListener('DOMContentLoaded', () => {
        updatePaymentMethodUI();
        updateCartDisplay();
    });
})();
