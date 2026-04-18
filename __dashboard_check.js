
        const API_URL = (window.location.protocol === 'file:' || window.location.hostname === 'localhost') ? 'http://localhost:5000/api' : '/api';
        const AUTH_STORAGE_KEYS = { token: 'token', legacyToken: 'eb_user_token', currentUser: 'eb_current_user' };

        // 26 PRODUCTS DATABASE
        const productsDatabase = [
            { id: 1, name: 'Spicy Mango Tango Chips', category: 'snacks', mrp: 150, wholesale: 85, earlyBird: 42, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjNMOV2tz95OSLAIB47ASXo67S_pql_zJD6Q&s', desc: 'Crunchy spicy mango flavored chips - perfect party snack!', stock: 120, offer: 'Buy 2 Get 1 Free' },
            { id: 2, name: 'Premium Leather Journal', category: 'stationery', mrp: 450, wholesale: 270, earlyBird: 135, img: 'https://i.etsystatic.com/5393636/r/il/7bf792/1542828775/il_570xN.1542828775_e92s.jpg', desc: 'Handcrafted brown leather bound notebook', stock: 45 },
            { id: 3, name: 'Matte Lipstick - Rust Red', category: 'cosmetics', mrp: 599, wholesale: 350, earlyBird: 175, img: 'https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2,q-40/static/img/product/261001/lakme-9to5-primer-matte-lip-color-mr3-red-rust-3-6-g-51_1_display_1711450645_06b66a55.jpg', desc: 'Rust red matte lipstick - long-lasting', stock: 60 },
            { id: 4, name: 'Organic Cotton T-Shirt', category: 'clothing', mrp: 1299, wholesale: 780, earlyBird: 390, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop', desc: 'White organic cotton t-shirt', stock: 30 },
            { id: 5, name: 'Noise Cancelling Earbuds', category: 'electronics', mrp: 3999, wholesale: 2399, earlyBird: 1199, img: 'https://m.media-amazon.com/images/I/51mVon5oCYL._AC_UF1000,1000_QL80_.jpg', desc: 'Wireless ANC earbuds', stock: 25, offer: 'Free Silicone Case' },
            { id: 6, name: 'Raw Himalayan Honey', category: 'organic', mrp: 650, wholesale: 390, earlyBird: 195, img: 'https://ishalife.sadhguru.org/media/catalog/product/n/f/nf0000806901_1__3.jpg?optimize=medium&fit=bounds&height=&width=', desc: 'Pure raw Himalayan honey', stock: 80 },
            { id: 7, name: 'Minimalist Leather Wallet', category: 'accessories', mrp: 1800, wholesale: 1080, earlyBird: 540, img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop', desc: 'RFID blocking leather wallet', stock: 40 },
            { id: 8, name: 'Ceramic Coffee Mug Set', category: 'handmade', mrp: 950, wholesale: 570, earlyBird: 285, img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop', desc: 'Set of 2 artisan mugs', stock: 35, offer: 'Combo with 2 Coasters' },
            { id: 9, name: 'Smart Fitness Band', category: 'electronics', mrp: 2499, wholesale: 1499, earlyBird: 750, img: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop', desc: 'Fitness tracker with heart rate monitor', stock: 55 },
            { id: 10, name: 'Bamboo Cutting Board', category: 'home', mrp: 890, wholesale: 534, earlyBird: 267, img: 'https://alloinnoware.com/cdn/shop/files/download_22b1d179-2d20-430a-ba9f-ac92a5211284_1024x1024.jpg?v=1770227851', desc: 'Eco-friendly bamboo board', stock: 70 },
            { id: 11, name: 'Aromatic Coffee Beans', category: 'organic', mrp: 550, wholesale: 330, earlyBird: 165, img: 'https://koreagro.com/images/products/arabica.webp', desc: 'Arabica coffee beans', stock: 90 },
            { id: 12, name: 'Premium Yoga Mat', category: 'sports', mrp: 1999, wholesale: 1199, earlyBird: 600, img: 'https://www.massyarias.com/wp-content/uploads/2021/06/massy_yogamat_2.jpg', desc: 'Non-slip yoga mat', stock: 28 },
            { id: 13, name: 'Wooden Puzzle Toy', category: 'toys', mrp: 450, wholesale: 270, earlyBird: 135, img: 'https://5.imimg.com/data5/SELLER/Default/2021/11/PM/TL/PY/138939338/wood-intelligence-game-500x500.jpg', desc: 'Educational wooden puzzle', stock: 65 },
            { id: 14, name: 'Scented Candles Set', category: 'home', mrp: 799, wholesale: 479, earlyBird: 240, img: 'https://houseofaroma.in/wp-content/uploads/2023/06/scented-candles-gift-set-banner.webp', desc: 'Set of 3 scented candles', stock: 50 },
            { id: 15, name: 'Wireless Mouse', category: 'electronics', mrp: 899, wholesale: 539, earlyBird: 270, img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop', desc: 'Ergonomic wireless mouse', stock: 100 },
            { id: 16, name: 'Cotton Throw Blanket', category: 'home', mrp: 1499, wholesale: 899, earlyBird: 450, img: 'https://m.media-amazon.com/images/I/71VOLqgWBQL._SX679_.jpg', desc: 'Soft cotton blanket', stock: 22 },
            { id: 17, name: 'Stainless Water Bottle', category: 'accessories', mrp: 599, wholesale: 359, earlyBird: 180, img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop', desc: 'Vacuum insulated bottle', stock: 110 },
            { id: 18, name: 'Vitamin C Face Serum', category: 'cosmetics', mrp: 1299, wholesale: 779, earlyBird: 390, img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop', desc: 'Brightening serum', stock: 48 },
            { id: 19, name: 'Bamboo Desk Organizer', category: 'stationery', mrp: 850, wholesale: 510, earlyBird: 255, img: 'https://static.wixstatic.com/media/9a1ba0_493ef4e15ef141b9b262339a46e7f7ea~mv2.png/v1/fill/w_747,h_569,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/9a1ba0_493ef4e15ef141b9b262339a46e7f7ea~mv2.png', desc: 'Bamboo desk organizer', stock: 75 },
            { id: 20, name: 'Mens Casual Sneakers', category: 'clothing', mrp: 2499, wholesale: 1499, earlyBird: 750, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop', desc: 'Comfort fit sneakers', stock: 32 },
            { id: 21, name: 'Protein Energy Bar Pack', category: 'snacks', mrp: 350, wholesale: 210, earlyBird: 105, img: 'https://calibar.in/cdn/shop/files/1.jpg?v=1720871312&width=1100', desc: 'Pack of 6 protein bars', stock: 140, offer: 'Buy 10 Get 2 Free' },
            { id: 22, name: 'Portable Bluetooth Speaker', category: 'electronics', mrp: 2999, wholesale: 1799, earlyBird: 900, img: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400&h=300&fit=crop', desc: 'Waterproof speaker', stock: 38, offer: '₹200 Off Voucher' },
            { id: 23, name: 'Handmade Natural Soap Set', category: 'handmade', mrp: 399, wholesale: 239, earlyBird: 120, img: 'https://images-cdn.ubuy.co.in/63c72c398abf490247261d03-handmade-natural-soap-bar-set-26-5-oz.jpg', desc: 'Set of 4 natural soaps', stock: 85 },
            { id: 24, name: 'Neoprene Laptop Sleeve', category: 'accessories', mrp: 999, wholesale: 599, earlyBird: 300, img: 'https://www.myimaginestore.com/media/catalog/product/cache/4a48ac28cbb6e9c41470e5be5a6d3043/2/6/2600216503abx.png', desc: '14" laptop sleeve', stock: 60 },
            { id: 25, name: 'Premium Matcha Green Tea', category: 'organic', mrp: 450, wholesale: 270, earlyBird: 135, img: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400&h=300&fit=crop', desc: 'Ceremonial grade matcha', stock: 95 },
            { id: 26, name: 'LED Desk Lamp', category: 'electronics', mrp: 1299, wholesale: 779, earlyBird: 390, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop', desc: 'Adjustable desk lamp', stock: 44 },
            { id: 27, name: 'Smart Thermos Bottle', category: 'accessories', mrp: 1200, wholesale: 720, earlyBird: 360, img: 'https://media.diy.com/is/image/KingfisherDigital/smart-flask-bottle-led-touch-screen-temperature-display-500ml-steel-thermos-white~5056673108364_01c_MP?$MOB_PREV$&$width=600&$height=600', desc: 'LCD temperature display bottle', stock: 80 },
            { id: 28, name: 'Ultra-slim Wireless Keyboard', category: 'electronics', mrp: 1500, wholesale: 900, earlyBird: 450, img: 'https://www.keychron.id/cdn/shop/files/Keychron-B1-Pro-Ultra-Slim-Wireless-Keyboard-75-percent-layout-for-Mac-Windows-and-Android-space-gray.webp?v=1722572426&width=1214', desc: 'Rechargeable multi-device keyboard', stock: 50 },
            { id: 29, name: 'Designer Silk Scarf', category: 'clothing', mrp: 850, wholesale: 510, earlyBird: 255, img: 'https://vintagevelvetonline.com/cdn/shop/files/rn-image_picker_lib_temp_259ecefa-7656-4911-9a7b-b1ec7a05b7ec.jpg?v=1747833543&width=1100', desc: '100% pure silk printed scarf', stock: 40 },
            { id: 30, name: 'Premium Organic Quinoa', category: 'organic', mrp: 400, wholesale: 240, earlyBird: 120, img: 'https://satopradhan.com/cdn/shop/products/quinoa-white-organic-and-wholesome-800g-saponin-free-premium-quality-unrefined-grains-without-preservatives-satopradhan-1-29954775875810_1500x1500.jpg?v=1696575033', desc: 'High-protein white quinoa', stock: 100 },
            { id: 31, name: 'Hand-poured Soy Candle', category: 'handmade', mrp: 550, wholesale: 330, earlyBird: 165, img: 'https://esmeraldacandleco.com/cdn/shop/files/lavender_luxury_background_1.webp?v=1769869978&width=713', desc: 'Lavender scented soy wax candle', stock: 60 },
            { id: 32, name: 'Bluetooth Over-Ear Headphones', category: 'electronics', mrp: 3500, wholesale: 2100, earlyBird: 1050, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', desc: 'Deep bass wireless headphones', stock: 30 },
            { id: 33, name: 'Executive Planner 2026', category: 'stationery', mrp: 600, wholesale: 360, earlyBird: 180, img: 'https://cdn1.bookmanager.com/i/m?b=E5Hnps8GB3bXIEHYQsABKQ&cb=1749795892', desc: 'Dated daily & weekly planner', stock: 120 },
            { id: 34, name: 'Artisan Herbal Tea Box', category: 'organic', mrp: 750, wholesale: 450, earlyBird: 225, img: 'https://chayamtea.com/cdn/shop/files/Wellness_Wonder_Lifestyle_Image_01.webp?v=1757066230&width=990', desc: 'Assorted herbal tea bags (pack of 20)', stock: 85 },
            { id: 35, name: 'Ceramic Dinner Set (6pc)', category: 'home', mrp: 2800, wholesale: 1680, earlyBird: 840, img: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=300&fit=crop', desc: 'Modern matte finished dinner set', stock: 20 },
            { id: 36, name: 'Plush Teddy Bear (Giant)', category: 'toys', mrp: 1200, wholesale: 720, earlyBird: 360, img: 'https://vermontteddybear.com/cdn/shop/files/vtb-22732-4bighunkalovebear-kbkf48001_keyword_20170815_1146.jpg?v=1771435091&width=533', desc: 'Soft and cuddly premium plush toy', stock: 45 },
            { id: 37, name: 'Adjustable PVC Dumbbells', category: 'sports', mrp: 1800, wholesale: 1080, earlyBird: 540, img: 'https://5.imimg.com/data5/SELLER/Default/2024/4/410064765/JI/AJ/JD/60170211/20-kg-adjustable-pvc-dumbbells-set-1000x1000.jpg', desc: '10kg home workout dumbbell set', stock: 35 },
            { id: 38, name: 'Electric Facial Cleansing Brush', category: 'cosmetics', mrp: 1400, wholesale: 840, earlyBird: 420, img: 'https://m.media-amazon.com/images/I/61r+eaagaoL._SL1500_.jpg', desc: 'Waterproof sonic face massager', stock: 55 },
            { id: 39, name: 'Abstract Wall Art Canvas', category: 'home', mrp: 999, wholesale: 599, earlyBird: 300, img: 'https://dessineart.com/cdn/shop/files/Image-1-Sun-Set-1.jpg?v=1743079490', desc: 'Modern living room wall decor', stock: 40 },
            { id: 40, name: 'Bluetooth Key Tracker', category: 'electronics', mrp: 600, wholesale: 360, earlyBird: 180, img: 'https://5.imimg.com/data5/ZT/PA/RB/SELLER-82344205/bluetooth-key-finder-500x500.jpg', desc: 'Smart tag for keys and luggage', stock: 150 },
            { id: 41, name: 'Almond Biscotti (Family Pack)', category: 'snacks', mrp: 450, wholesale: 270, earlyBird: 135, img: 'https://thenovicechefblog.com/wp-content/uploads/2012/09/Almond-Biscotti-Image.jpg', desc: 'Traditional Italian almond cookies', stock: 110 },
            { id: 42, name: 'Recycled Paper Notebooks (3pk)', category: 'stationery', mrp: 300, wholesale: 180, earlyBird: 90, img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=300&fit=crop', desc: 'Eco-friendly A5 notebook set', stock: 200 },
            { id: 43, name: 'Lavender & Sea Salt Soak', category: 'cosmetics', mrp: 500, wholesale: 300, earlyBird: 150, img: 'https://media.istockphoto.com/id/171328753/photo/aromatherapy-lavender-bath-salt-and-massage-oil.jpg?s=1024x1024&w=is&k=20&c=Nj52c-9Vu-EBDzRdOBkDXGhbvpXlBdlKymZxeU3n89g=', desc: 'Relaxing aromatherapy bath salts', stock: 90 },
            { id: 44, name: 'Memory Foam Travel Pillow', category: 'accessories', mrp: 800, wholesale: 480, earlyBird: 240, img: 'https://travel-blue.com/wp-content/uploads/2017/12/TB232-w-05-1024x1024.jpg', desc: 'Ergonomic neck support for travel', stock: 75 },
            { id: 45, name: 'Solar Powered Power Bank', category: 'electronics', mrp: 2200, wholesale: 1320, earlyBird: 660, img: 'https://images-cdn.api.ubuy.co.in/66e1c76559bb290d3a738c3d-heavy-duty-solar-power-bank-qi-portable.jpg', desc: '20000mAh solar charging battery pack', stock: 65 },
            { id: 46, name: 'Mini Succulent Ceramic Pot', category: 'home', mrp: 350, wholesale: 210, earlyBird: 105, img: 'https://www.satyamkraft.in/cdn/shop/files/green3_1800x1800.jpg?v=1745213840', desc: 'Artificial succulent for desk decor', stock: 130 }
        ];

        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        let isFirstOrder = JSON.parse(localStorage.getItem('eb_orders') || '[]').length === 0;
        let currentCategory = 'all', currentSort = 'name', currentSearch = '';
        let selectedPaymentMethod = 'upi';

        function showToast(msg, type) { let t = document.createElement('div'); t.className = `toast ${type === 'error' ? 'bg-red-500' : 'bg-green-500'} text-white px-4 py-2 rounded-lg shadow-lg text-sm`; t.innerHTML = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3000); }
        function persistCart() {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }

        function formatMoney(val) { return `₹${Number(val || 0).toLocaleString('en-IN')}`; }

        function updateCartUI() {
            let badge = document.getElementById('cartBadgeSide');
            let overviewCount = document.getElementById('overviewCartCount');
            let count = cart.reduce((s, i) => s + i.quantity, 0);
            if (badge) badge.innerText = count;
            if (overviewCount) overviewCount.innerText = count;
            if (document.getElementById('cartItemsContainer')) renderCartItems();
            updatePaymentSummaryGlobally();
        }

        function calculateTotals() {
            let subtotal = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
            if (subtotal === 0) return { subtotal: 0, discount: 0, tax: 0, shipping: 0, total: 0 };
            let discount = isFirstOrder ? subtotal * 0.5 : 0;
            let afterDiscount = subtotal - discount;
            let tax = afterDiscount * 0.18;
            let shipping = afterDiscount > 1500 ? 0 : 99;
            return { subtotal, discount, tax, shipping, total: afterDiscount + tax + shipping };
        }

        function renderCartItems() {
            let container = document.getElementById('cartItemsContainer');
            if (!container) return;
            let html = '';
            if (cart.length === 0) {
                html = '<div class="text-center py-20 text-gray-400"><i class="ri-shopping-cart-line text-6xl mb-4"></i><p class="text-lg font-medium">Your cart is empty</p><button onclick="showSection(\'products\')" class="mt-4 text-orange-500 font-bold hover:underline">Browse Products</button></div>';
            } else {
                html = '<div class="divide-y mb-4">';
                cart.forEach((item, idx) => {
                    const imgUrl = item.img || productsDatabase.find(p => p.id === item.id)?.img || 'https://placehold.co/100x100?text=Product';
                    html += `
                    <div class="py-5 flex items-center gap-4">
                        <img src="${imgUrl}" class="w-20 h-20 object-cover rounded-xl border flex-shrink-0 shadow-sm" onerror="this.src='https://placehold.co/100x100?text=Product'">
                        <div class="flex-1 min-w-0">
                            <p class="font-bold text-gray-800 truncate text-base">${item.name}</p>
                            <div class="flex items-center gap-3 mt-2">
                                <div class="flex items-center border rounded-lg overflow-hidden h-8 bg-gray-50">
                                    <button onclick="updateCartQty(${item.id}, -1)" class="px-2 hover:bg-gray-200 transition-colors"><i class="ri-subtract-line text-xs"></i></button>
                                    <span class="px-3 font-bold text-sm min-w-[2rem] text-center">${item.quantity}</span>
                                    <button onclick="updateCartQty(${item.id}, 1)" class="px-2 hover:bg-gray-200 transition-colors"><i class="ri-add-line text-xs"></i></button>
                                </div>
                                <span class="text-sm text-gray-500">× ${formatMoney(item.price)}</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="font-black text-orange-600 whitespace-nowrap text-lg">${formatMoney(item.price * item.quantity)}</span>
                            <button onclick="removeCartItem(${idx})" class="text-gray-300 hover:text-red-500 p-2 transition-colors" title="Remove item"><i class="ri-delete-bin-line text-xl"></i></button>
                        </div>
                    </div>`;
                });
                html += '</div>';
            }
            container.innerHTML = html;
            let totals = calculateTotals();
            document.getElementById('cartSubtotalVal').innerText = formatMoney(totals.subtotal);
            document.getElementById('cartDiscountVal').innerText = formatMoney(totals.discount);
            document.getElementById('cartTaxVal').innerText = formatMoney(totals.tax);
            document.getElementById('cartShippingVal').innerText = (totals.shipping === 0 && cart.length > 0) ? 'Free' : formatMoney(totals.shipping);
            document.getElementById('cartTotalVal').innerText = formatMoney(totals.total);
            let discountRow = document.getElementById('discountRowCart');
            if (discountRow) discountRow.style.display = isFirstOrder && totals.subtotal > 0 ? 'flex' : 'none';
        }

        function updatePaymentSummaryGlobally() { let t = calculateTotals(); if (document.getElementById('paySubtotalSpan')) document.getElementById('paySubtotalSpan').innerText = formatMoney(t.subtotal); if (document.getElementById('payDiscountSpan')) document.getElementById('payDiscountSpan').innerText = formatMoney(t.discount); if (document.getElementById('payExtraSpan')) document.getElementById('payExtraSpan').innerText = formatMoney(t.tax + t.shipping); if (document.getElementById('payFinalSpan')) document.getElementById('payFinalSpan').innerText = formatMoney(t.total); }
        window.removeCartItem = function (idx) { cart.splice(idx, 1); persistCart(); showToast('Item removed', 'info'); };

        function addToCart(product, qty) {
            let price = isFirstOrder ? product.earlyBird : product.wholesale;
            let existing = cart.find(i => i.id === product.id);
            if (existing) existing.quantity += qty;
            else cart.push({ id: product.id, name: product.name, price: price, quantity: qty, img: product.img });
            persistCart();
            showToast(`${product.name} added to cart`, 'success');
        }

        window.openProductModal = function (productId) {
            const product = productsDatabase.find(p => p.id === productId);
            if (!product) return;
            const price = isFirstOrder ? product.earlyBird : product.wholesale;
            const modalHtml = `
                <div class="modal-backdrop" id="productModal">
                    <div class="product-modal p-6">
                        <button onclick="closeModal()" class="flex items-center gap-1.5 text-gray-400 hover:text-orange-500 transition mb-4 text-xs font-bold uppercase tracking-wider group">
                            <i class="ri-arrow-left-line transition-transform group-hover:-translate-x-1 text-base"></i> Back to Products
                        </button>
                        <div class="flex justify-between items-start mb-3">
                            <h2 class="text-2xl font-bold text-gray-800">${product.name}</h2>
                            <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                        </div>
                        <div class="cursor-zoom-in group relative mb-4" onclick="window.open('${product.img}', '_blank')" title="Click to view original high-resolution image">
                            <img src="${product.img}" class="w-full h-auto max-h-[400px] object-contain rounded-xl bg-gray-50 border border-gray-100" onerror="this.src='https://placehold.co/400x300?text=Product'">
                            <div class="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all rounded-xl">
                                <i class="ri-zoom-in-line text-3xl text-white opacity-0 group-hover:opacity-100 transition-opacity"></i>
                            </div>
                        </div>
                        <p class="text-gray-600 mb-3">${product.desc}</p>
                        ${product.offer ? `<div class="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-xl flex items-center gap-2 text-orange-700 font-bold text-sm">
                            <i class="ri-coupon-2-line text-lg"></i> Special Offer: ${product.offer}
                        </div>` : ''}
                        <div class="flex items-baseline gap-2 mb-2">
                            <span class="text-3xl font-black text-orange-600">${formatMoney(price)}</span>
                            <span class="line-through text-gray-400">${formatMoney(product.mrp)}</span>
                            <span class="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">${isFirstOrder ? '50% OFF' : 'Wholesale'}</span>
                        </div>
                        <p class="text-sm text-gray-500 mb-4">📦 Stock: ${product.stock} units | 🏷️ ${product.category}</p>
                        <div class="flex gap-3 mt-2">
                            <input type="number" id="modalQty" value="1" min="1" max="${product.stock}" class="w-20 border rounded-lg px-3 py-2 text-center">
                            <button onclick="addFromModal(${product.id}); closeModal();" class="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-xl font-semibold transition">Add to Cart</button>
                            <button onclick="buyNowFromModal(${product.id}); closeModal();" class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-xl font-semibold transition">Buy Now</button>
                        </div>
                    </div>
                </div>`;
            document.body.insertAdjacentHTML('beforeend', modalHtml);
        };

        window.addFromModal = function (pid) { const p = productsDatabase.find(pr => pr.id === pid); const qty = parseInt(document.getElementById('modalQty')?.value || 1); if (p && qty > 0) addToCart(p, qty); };
        window.buyNowFromModal = function (pid) { const p = productsDatabase.find(pr => pr.id === pid); if (p) { addToCart(p, 1); showSection('payment'); } };
        window.closeModal = function () { const modal = document.getElementById('productModal'); if (modal) modal.remove(); };

        function updateCheckoutProgressBar(currentStep) {
            const progressBar = document.getElementById('checkoutProgressBar');
            if (!progressBar) return;

            const steps = ['checkoutStep1', 'checkoutStep2', 'checkoutStep3'];

            if (currentStep === 0) { // Hide progress bar
                progressBar.classList.add('hidden');
                return;
            } else {
                progressBar.classList.remove('hidden');
            }

            steps.forEach((stepId, index) => {
                const stepElement = document.getElementById(stepId);
                if (stepElement) {
                    const circle = stepElement.querySelector('div');
                    const text = stepElement.querySelector('span');

                    // Reset styles
                    circle.classList.remove('bg-orange-500', 'border-orange-500', 'text-white', 'bg-green-500', 'border-green-500');
                    circle.classList.add('border-gray-300', 'bg-white', 'text-gray-500');
                    text.classList.remove('text-orange-500', 'text-green-500');
                    text.classList.add('text-gray-500');

                    if (index + 1 < currentStep) { // Completed steps
                        circle.classList.remove('border-gray-300', 'bg-white', 'text-gray-500');
                        circle.classList.add('bg-green-500', 'border-green-500', 'text-white');
                        text.classList.remove('text-gray-500');
                        text.classList.add('text-green-500');
                    } else if (index + 1 === currentStep) { // Current step
                        circle.classList.remove('border-gray-300', 'bg-white', 'text-gray-500');
                        circle.classList.add('bg-orange-500', 'border-orange-500', 'text-white');
                        text.classList.remove('text-gray-500');
                        text.classList.add('text-orange-500');
                    }
                }
            });
        }

        function filterAndDisplayProducts() {
            let filtered = [...productsDatabase];
            if (currentSearch) filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase()) || p.category.includes(currentSearch));
            if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
            let priceKey = isFirstOrder ? 'earlyBird' : 'wholesale';
            if (currentSort === 'price_low') filtered.sort((a, b) => a[priceKey] - b[priceKey]);
            else if (currentSort === 'price_high') filtered.sort((a, b) => b[priceKey] - a[priceKey]);
            else filtered.sort((a, b) => a.name.localeCompare(b.name));
            let grid = document.getElementById('productsGrid');
            if (!grid) return;
            if (!filtered.length) { grid.innerHTML = '<div class="col-span-full text-center py-10 text-gray-400">No products found</div>'; return; }
            grid.innerHTML = filtered.map(p => {
                let price = isFirstOrder ? p.earlyBird : p.wholesale;
                return `<div class="product-card" onclick="openProductModal(${p.id})">
                            <div class="h-32 md:h-48 bg-gray-100 relative overflow-hidden group">
                                <img src="${p.img}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" onerror="this.src='https://placehold.co/300x200?text=Product'">
                                <span class="absolute top-1.5 left-1.5 bg-black/60 text-white text-[8px] md:text-[10px] px-1.5 md:px-2 py-0.5 rounded-full">${p.category}</span>
                                ${isFirstOrder ? '<span class="absolute top-1.5 right-1.5 bg-orange-500 text-white text-[8px] md:text-[10px] px-1.5 md:px-2 py-0.5 rounded-full font-bold shadow-sm">50% OFF</span>' : ''}
                                ${p.offer ? `<span class="absolute bottom-1.5 left-1.5 bg-blue-600 text-white text-[8px] md:text-[10px] px-1.5 md:px-2 py-0.5 rounded-full font-bold shadow-sm animate-pulse"><i class="ri-gift-line"></i> ${p.offer}</span>` : ''}
                            </div>
                            <div class="p-2 md:p-4 flex flex-col flex-1">
                                <h4 class="font-bold text-gray-800 text-[11px] md:text-base line-clamp-2 min-h-[2.25rem] md:min-h-[2.5rem] leading-tight md:leading-snug">${p.name}</h4>
                                <div class="mt-1 mb-2">
                                    <div class="flex items-baseline gap-1.5">
                                        <span class="text-orange-600 font-black text-sm md:text-xl">${formatMoney(price)}</span>
                                        <span class="text-[8px] md:text-[10px] text-gray-400 line-through">${formatMoney(p.mrp)}</span>
                                    </div>
                                    <p class="text-[8px] md:text-[10px] text-orange-500 font-bold uppercase tracking-wide">${isFirstOrder ? 'Early Bird Price' : 'Wholesale Price'}</p>
                                </div>
                                <div class="mt-auto pt-2 border-t border-gray-50 flex flex-col gap-2">
                                    <div class="flex items-center justify-between">
                                        <div class="flex items-center gap-1 text-[9px] md:text-xs text-gray-500">
                                            <i class="ri-box-3-line"></i>
                                            <span>Stock: <span class="${p.stock < 30 ? 'text-red-500 font-bold' : 'text-green-600'}">${p.stock}</span></span>
                                        </div>
                                        <input id="qty_${p.id}" type="number" value="1" min="1" class="w-10 md:w-14 border rounded-lg px-1 text-center text-[10px] md:text-sm py-0.5" onclick="event.stopPropagation()">
                                    </div>
                                    <button onclick="event.stopPropagation(); addToCartById(${p.id})" class="w-full bg-blue-900 hover:bg-blue-800 text-white py-2 rounded-lg text-[10px] md:text-sm font-bold transition flex items-center justify-center gap-1 shadow-sm">
                                        <i class="ri-shopping-cart-2-line"></i> <span>Add to Cart</span>
                                    </button>
                                </div>
                            </div>
                        </div>`;
            }).join('');
        }

        window.addToCartById = function (pid) { let p = productsDatabase.find(pr => pr.id === pid); let qty = parseInt(document.getElementById(`qty_${pid}`)?.value || 1); if (p) addToCart(p, qty); };

        function initPaymentOptions() { const setActive = (method) => { selectedPaymentMethod = method; document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected', 'bg-orange-50')); if (method === 'upi') document.getElementById('optionUpi').classList.add('selected', 'bg-orange-50'); else document.getElementById('optionCard').classList.add('selected', 'bg-orange-50'); document.getElementById('upiDetailsPanel').classList.toggle('hidden', method !== 'upi'); document.getElementById('cardDetailsPanel').classList.toggle('hidden', method !== 'card'); }; document.getElementById('optionUpi').onclick = () => setActive('upi'); document.getElementById('optionCard').onclick = () => setActive('card'); setActive('upi'); }

        window.updateCartQty = function (id, delta) {
            const item = cart.find(i => i.id === id);
            if (item) { item.quantity = Math.max(1, item.quantity + delta); persistCart(); }
        };

        window.placeOrder = function () {
            if (cart.length === 0) { showToast('Cart empty', 'error'); return; }
            const addr = document.getElementById('billingAddr')?.value.trim();
            const city = document.getElementById('billingCity')?.value.trim();
            const pin = document.getElementById('billingPincode')?.value.trim();

            if (!addr || !city || !pin) { showToast('Please complete billing address details', 'error'); return; }

            // Save/Update address in profile information
            let userData = JSON.parse(localStorage.getItem('userData') || '{}');
            userData.address = `${addr}, ${city} - ${pin}`;
            localStorage.setItem('userData', JSON.stringify(userData));
            loadUserData(); // Refresh profile display immediately

            if (selectedPaymentMethod === 'upi') {
                const upi = document.getElementById('upiIdInput')?.value.trim();
                if (!upi) { showToast('Please enter a valid UPI ID', 'error'); return; }
            } else if (selectedPaymentMethod === 'card') {
                const card = document.getElementById('cardNumber')?.value.trim();
                const exp = document.getElementById('cardExpiry')?.value.trim();
                const cvv = document.getElementById('cardCvv')?.value.trim();
                if (!card || !exp || !cvv) { showToast('Please enter all card details', 'error'); return; }
                if (card.length < 16) { showToast('Invalid card number', 'error'); return; }
            }

            const totals = calculateTotals();
            const newOrder = {
                id: 'EB-' + Math.floor(100000 + Math.random() * 900000),
                date: new Date().toLocaleString(),
                items: [...cart],
                total: totals.total,
                status: 'Processing'
            };
            let orders = JSON.parse(localStorage.getItem('eb_orders') || '[]');
            orders.unshift(newOrder);
            localStorage.setItem('eb_orders', JSON.stringify(orders));
            isFirstOrder = false;

            // SIMULATION: Auto-update status from 'Processing' to 'Shipped' after 15 seconds
            setTimeout(() => {
                let currentOrders = JSON.parse(localStorage.getItem('eb_orders') || '[]');
                const idx = currentOrders.findIndex(o => o.id === newOrder.id);
                if (idx !== -1) {
                    currentOrders[idx].status = 'Shipped';
                    localStorage.setItem('eb_orders', JSON.stringify(currentOrders));
                    // Refresh view if user is looking at orders section
                    if (!document.getElementById('ordersSection').classList.contains('hidden-section')) {
                        renderOrders();
                    }
                }
            }, 15000);

            showToast(`Order ${newOrder.id} placed successfully!`, 'success');
            cart = []; persistCart();
            showSection('successSection');
            setTimeout(() => { showSection('orders'); updateOverviewStats(); filterAndDisplayProducts(); }, 400);
        };
        function goToPaymentFromCart() { if (cart.length === 0) { showToast('Cart empty', 'error'); return; } showSection('payment'); updatePaymentSummaryGlobally(); initPaymentOptions(); }

        function showSection(section) {
            window.scrollTo({ top: 0, behavior: 'instant' });
            document.querySelectorAll('.section').forEach(el => el.classList.add('hidden-section'));
            let target = document.getElementById(`${section}Section`);
            if (target) target.classList.remove('hidden-section');
            if (document.getElementById('sidebar')) document.getElementById('sidebar').classList.remove('mobile-open');
            document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
            let activeBtn = document.getElementById(`nav${section.charAt(0).toUpperCase() + section.slice(1)}`);
            if (activeBtn) activeBtn.classList.add('active');
            if (section === 'cart') renderCartItems();
            // Update checkout progress bar visibility and state
            if (section === 'payment') {
                updatePaymentSummaryGlobally();
                initPaymentOptions();
                // Pre-fill checkout address from profile column
                const userData = JSON.parse(localStorage.getItem('userData') || '{}');
                if (userData.address && !document.getElementById('billingAddr').value) {
                    const parts = userData.address.split(', ');
                    document.getElementById('billingAddr').value = parts[0] || '';
                    if (parts[1]) {
                        const cityParts = parts[1].split(' - ');
                        document.getElementById('billingCity').value = cityParts[0] || '';
                        document.getElementById('billingPincode').value = cityParts[1] || '';
                    }
                }
                updateCheckoutProgressBar(2);
            } else if (section === 'cart') {
                updateCheckoutProgressBar(1);
            } else if (section === 'successSection') {
                updateCheckoutProgressBar(3);
            } else {
                updateCheckoutProgressBar(0); // Hide progress bar for other sections
            }
            if (section === 'notifications') renderNotifications();
            if (section === 'orders') renderOrders();
        }

        // Notifications Implementation
        const notifications = [
            { id: 1, title: 'Order Confirmed', text: 'Your consignment for "Spicy Mango Chips" is ready.', time: '10m ago', icon: 'ri-checkbox-circle-line', color: 'text-green-500' },
            { id: 2, title: '50% Discount Applied', text: 'You have successfully unlocked the first order discount.', time: '1h ago', icon: 'ri-percent-line', color: 'text-orange-500' },
            { id: 3, title: 'Verification Success', text: 'Your business GSTIN has been verified.', time: '5h ago', icon: 'ri-shield-check-line', color: 'text-blue-500' }
        ];

        function renderOrders() {
            const list = document.getElementById('ordersList');
            if (!list) return;
            let orders = JSON.parse(localStorage.getItem('eb_orders') || '[]');
            if (orders.length === 0) {
                list.innerHTML = `<div class="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300"><i class="ri-file-list-line text-5xl text-gray-300"></i><p class="text-gray-500 mt-2">No orders found yet</p></div>`;
                return;
            }
            list.innerHTML = orders.map(order => {
                const statusMap = { 'Processing': 33, 'Shipped': 66, 'Delivered': 100, 'Cancelled': 0 };
                const progressWidth = statusMap[order.status] || 33;
                const statusColor = order.status === 'Delivered' ? 'bg-green-500' : (order.status === 'Cancelled' ? 'bg-red-500' : 'bg-orange-500');
                const isCancelled = order.status === 'Cancelled';

                return `
                <div class="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
                    <div class="flex justify-between items-center border-b pb-4">
                        <div><p class="text-xs font-bold text-gray-400 uppercase">Order ID</p><p class="font-bold text-gray-800">${order.id}</p></div>
                        <div class="text-right"><p class="text-xs font-bold text-gray-400 uppercase">Date</p><p class="text-sm text-gray-700">${order.date}</p></div>
                    </div>
                    <div class="space-y-2">
                        ${order.items.map(item => `<div class="flex justify-between text-sm"><span class="text-gray-600">${item.quantity}x ${item.name}</span><span class="font-medium text-gray-800">${formatMoney(item.price * item.quantity)}</span></div>`).join('')}
                    </div>

                    ${!isCancelled ? `
                    <!-- TRACK ORDER STATUS BAR -->
                    <div class="py-2">
                        <div class="flex justify-between text-[10px] font-bold text-gray-400 uppercase mb-2">
                            <span class="${order.status === 'Processing' ? 'text-orange-500' : 'text-gray-400'}">Processing</span>
                            <span class="${order.status === 'Shipped' ? 'text-orange-500' : 'text-gray-400'}">Shipped</span>
                            <span class="${order.status === 'Delivered' ? 'text-orange-500' : 'text-gray-400'}">Delivered</span>
                        </div>
                        <div class="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                            <div class="${statusColor} h-full transition-all duration-1000" style="width: ${progressWidth}%"></div>
                        </div>
                    </div>` : ''}

                    <div class="flex justify-between items-center pt-4 border-t">
                        <div class="flex items-center gap-3">
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : (order.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800')}">
                                ${order.status === 'Delivered' ? '<i class="ri-checkbox-circle-line mr-1"></i>' : (order.status === 'Cancelled' ? '<i class="ri-close-circle-line mr-1"></i>' : '<i class="ri-refresh-line mr-1 animate-spin"></i>')} ${order.status}
                            </span>
                            ${order.status === 'Processing' ? `
                                <button onclick="cancelOrder('${order.id}')" class="text-[10px] font-bold text-red-500 hover:text-red-700 uppercase tracking-wider transition">Cancel Order</button>
                            ` : ''}
                        </div>
                        <div class="text-right"><p class="text-xs font-bold text-gray-400 uppercase">Total</p><p class="text-lg font-black text-orange-600">${formatMoney(order.total)}</p></div>
                    </div>
                </div>
            `}).join('');
        }

        window.cancelOrder = function (orderId) {
            if (!confirm('Are you sure you want to cancel this order?')) return;
            let orders = JSON.parse(localStorage.getItem('eb_orders') || '[]');
            const idx = orders.findIndex(o => o.id === orderId);
            if (idx !== -1 && orders[idx].status === 'Processing') {
                orders[idx].status = 'Cancelled';
                localStorage.setItem('eb_orders', JSON.stringify(orders));
                showToast('Order cancelled successfully', 'info');
                renderOrders();
                updateOverviewStats();
            }
        };

        function updateOverviewStats() {
            let orders = JSON.parse(localStorage.getItem('eb_orders') || '[]');
            const activeOrders = orders.filter(o => o.status !== 'Cancelled');
            const totalSpent = activeOrders.reduce((sum, o) => sum + o.total, 0);
            if (document.getElementById('totalOrders')) document.getElementById('totalOrders').innerText = activeOrders.length;
            if (document.getElementById('totalSpent')) document.getElementById('totalSpent').innerText = formatMoney(totalSpent);
        }

        function renderNotifications() {
            const list = document.getElementById('notificationsList');
            if (!list) return;
            list.innerHTML = notifications.map(n => `
                <div class="bg-white p-4 rounded-xl border border-gray-100 flex items-center gap-4 hover:border-orange-200 transition">
                    <div class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center ${n.color}"><i class="${n.icon} text-xl"></i></div>
                    <div class="flex-1">
                        <h4 class="font-bold text-sm text-gray-800">${n.title}</h4>
                        <p class="text-xs text-gray-500">${n.text}</p>
                    </div>
                    <span class="text-[10px] text-gray-400 font-medium">${n.time}</span>
                </div>
            `).join('');
        }

        // Settings Implementation
        function saveSettings() {
            const config = { email: document.getElementById('emailNotif').checked, sms: document.getElementById('smsNotif').checked };
            localStorage.setItem('eb_app_settings', JSON.stringify(config));
            showToast('Account preferences saved!', 'success');
        }

        function getAuthToken() {
            return localStorage.getItem(AUTH_STORAGE_KEYS.token) || localStorage.getItem(AUTH_STORAGE_KEYS.legacyToken) || '';
        }

        function clearAuthSession() {
            localStorage.removeItem(AUTH_STORAGE_KEYS.token);
            localStorage.removeItem(AUTH_STORAGE_KEYS.legacyToken);
            localStorage.removeItem(AUTH_STORAGE_KEYS.currentUser);
            localStorage.removeItem('userData');
            localStorage.removeItem('businessName');
            localStorage.removeItem('cart');
            localStorage.removeItem('eb_orders');
        }

        async function authorizedFetch(path, options = {}) {
            const token = getAuthToken();
            const headers = new Headers(options.headers || {});

            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }

            const response = await fetch(`${API_URL}${path}`, {
                ...options,
                headers
            });

            if (response.status === 401 || response.status === 403) {
                clearAuthSession();
                showToast('Your session has ended. Please log in again.', 'error');
                setTimeout(() => window.location.href = 'index.html?auth=login&message=session-expired', 400);
                throw new Error('AUTH_SESSION_INVALID');
            }

            return response;
        }

        async function validateSession() {
            const token = getAuthToken();

            if (!token) {
                clearAuthSession();
                window.location.href = 'index.html?auth=login';
                return false;
            }

            try {
                const response = await authorizedFetch('/auth/me');

                if (!response.ok) {
                    clearAuthSession();
                    window.location.href = 'index.html?auth=login';
                    return false;
                }

                const data = await response.json();
                if (data.user) {
                    localStorage.setItem(AUTH_STORAGE_KEYS.currentUser, JSON.stringify(data.user));
                    localStorage.setItem('userData', JSON.stringify(data.user));
                    localStorage.setItem('businessName', data.user.businessName || data.user.business_name || '');
                }

                return true;
            } catch (error) {
                if (error.message !== 'AUTH_SESSION_INVALID') {
                    clearAuthSession();
                    window.location.href = 'index.html?auth=login';
                }
                return false;
            }
        }

        function getCurrentUserData() {
            const currentUser = localStorage.getItem(AUTH_STORAGE_KEYS.currentUser);
            if (currentUser) {
                return JSON.parse(currentUser);
            }

            const legacyUser = localStorage.getItem('userData');
            return legacyUser ? JSON.parse(legacyUser) : null;
        }

        // Access Control Implementation
        function implementAccess() {
            const token = getAuthToken();
            if (!token) {
                clearAuthSession();
                window.location.href = 'index.html?auth=login';
                return false;
            }
            return true;
        }

        async function logout() {
            try {
                await authorizedFetch('/auth/logout', { method: 'POST' });
            } catch (error) {
                if (error.message !== 'AUTH_SESSION_INVALID') {
                    showToast('Unable to reach logout service. Clearing your local session.', 'info');
                }
            } finally {
                clearAuthSession();
                showToast('Logged out securely', 'info');
                setTimeout(() => window.location.href = 'index.html', 400);
            }
        }
        let isEditingProfile = false;
        function toggleEditProfile() {
            const fields = [
                { id: 'dispBusinessName', key: 'businessName', type: 'text' },
                { id: 'dispOwnerName', key: 'fullName', type: 'text' },
                { id: 'dispEmail', key: 'email', type: 'email' },
                { id: 'dispPhone', key: 'phone', type: 'tel' },
                { id: 'dispBusinessType', key: 'businessType', type: 'text' },
                { id: 'dispGST', key: 'gst', type: 'text' },
                { id: 'dispAddress', key: 'address', type: 'textarea' }
            ];

            if (!isEditingProfile) {
                fields.forEach(field => {
                    const el = document.getElementById(field.id);
                    const val = el.innerText;
                    if (field.type === 'textarea') {
                        el.innerHTML = `<textarea id="edit_${field.id}" class="w-full border border-orange-200 rounded-lg px-2 py-1 text-sm focus:ring-1 focus:ring-orange-300 outline-none h-20">${val}</textarea>`;
                    } else {
                        el.innerHTML = `<input type="${field.type}" id="edit_${field.id}" value="${val}" class="w-full border border-orange-200 rounded-lg px-2 py-1 text-sm focus:ring-1 focus:ring-orange-300 outline-none">`;
                    }
                });
                const btn = document.getElementById('editProfileBtn');
                btn.innerHTML = '💾 Save Changes';
                btn.classList.replace('bg-blue-900', 'bg-green-600');
                btn.classList.replace('hover:bg-blue-800', 'hover:bg-green-700');
                isEditingProfile = true;
            } else {
                // Field Validation
                const emailInput = document.getElementById('edit_dispEmail');
                const phoneInput = document.getElementById('edit_dispPhone');
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const phoneRegex = /^\+?[0-9]{10,15}$/;

                if (emailInput && !emailRegex.test(emailInput.value.trim())) {
                    showToast('Please enter a valid email address', 'error');
                    return;
                }
                if (phoneInput && !phoneRegex.test(phoneInput.value.trim().replace(/\s/g, ''))) {
                    showToast('Please enter a valid phone number (10-15 digits)', 'error');
                    return;
                }

                loadUserData();
                const btn = document.getElementById('editProfileBtn');
                btn.innerHTML = '✏️ Edit Profile';
                btn.classList.replace('bg-green-600', 'bg-blue-900');
                btn.classList.replace('hover:bg-green-700', 'hover:bg-blue-800');
                isEditingProfile = false;
                showToast('Profile editing is not enabled yet. Showing your registered account details.', 'info');
            }
        }

        function downloadReport() {
            const userData = getCurrentUserData() || {};
            const totals = calculateTotals();
            const report = `Early Bird Business Report\nGenerated: ${new Date().toLocaleString()}\n\nBusiness Info:\nName: ${userData.businessName || userData.business_name || 'Not provided'}\nOwner: ${userData.fullName || userData.full_name || 'Not provided'}\nEmail: ${userData.email || 'Not provided'}\nPhone: ${userData.phone || 'Not provided'}\nType: ${userData.businessType || userData.business_type || 'Not provided'}\nGST: ${userData.gst || 'Not provided'}\nAddress: ${userData.address || 'Not provided'}\n\nDashboard Stats:\nTotal Orders: ${document.getElementById('totalOrders').innerText}\nTotal Spent: ${document.getElementById('totalSpent').innerText}\nCart Items: ${document.getElementById('overviewCartCount').innerText}\n\nEst. Cart Value: ${formatMoney(totals.total)}`;
            const blob = new Blob([report], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${(userData.businessName || userData.business_name || 'Business').replace(/\s+/g, '_')}_Report.txt`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            showToast('Business report downloaded!', 'success');
        }

        window.openSecurityModal = function () { document.getElementById('securityModal').classList.remove('hidden'); };
        window.closeSecurityModal = function () { document.getElementById('securityModal').classList.add('hidden'); };
        window.handleSecurityUpdate = function (e) {
            e.preventDefault();
            const n = document.getElementById('newPwd').value;
            const c = document.getElementById('confirmNewPwd').value;
            if (n !== c) { showToast('Passwords do not match', 'error'); return; }
            if (n.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
            showToast('Security settings updated successfully!', 'success');
            closeSecurityModal();
        };

        function loadUserData() {
            const userData = getCurrentUserData();
            if (!userData) {
                clearAuthSession();
                window.location.href = 'index.html?auth=login';
                return;
            }

            const businessName = userData.businessName || userData.business_name || 'Not provided';
            const ownerName = userData.fullName || userData.full_name || 'Not provided';
            const email = userData.email || 'Not provided';
            const phone = userData.phone || 'Not provided';
            const businessType = userData.businessType || userData.business_type || 'Not provided';
            const gst = userData.gst || 'Not provided';
            const address = userData.address || 'Not provided';
            const memberSince = userData.memberSince || 'Not available';
            const avatarLetter = businessName !== 'Not provided' ? businessName.charAt(0).toUpperCase() : 'U';

            document.getElementById('navBusinessName').innerText = businessName;
            document.getElementById('sidebarBusinessName').innerText = businessName;
            document.getElementById('navAvatar').innerText = avatarLetter;
            document.getElementById('profileAvatarLarge').innerText = avatarLetter;
            document.getElementById('profileBusinessNameLarge').innerText = businessName;
            document.getElementById('dispBusinessName').innerText = businessName;

            if (userData) {
                document.getElementById('dispOwnerName').innerText = userData.fullName || userData.full_name || 'Owner Name';
                document.getElementById('dispEmail').innerText = userData.email || 'business@earlybird.com';
                document.getElementById('dispPhone').innerText = userData.phone || '+91 98765 43210';
                document.getElementById('dispMemberSince').innerText = userData.memberSince || 'January 2025';
                document.getElementById('profileEmailLarge').innerText = userData.email || 'business@earlybird.com';
                document.getElementById('dispBusinessType').innerText = userData.businessType || 'Retail & Wholesale';
                document.getElementById('dispGST').innerText = userData.gst || '22AAAAA0000A1Z';
                document.getElementById('dispAddress').innerText = userData.address || '123, Business Park, Andheri East, Mumbai - 400093';

                let orders = JSON.parse(localStorage.getItem('eb_orders') || '[]');
                isFirstOrder = orders.length === 0;
                document.getElementById('discountStatusBadge').innerHTML = isFirstOrder ? "🎉 50% OFF Eligible" : "Wholesale Member";
            }
        }

        // Chatbot
        const chatMessages = document.getElementById('chatMessages');
        const chatInput = document.getElementById('chatInput');
        const sendChat = document.getElementById('sendChat');
        const chatToggle = document.getElementById('chatToggle');
        const chatWindow = document.getElementById('chatWindow');
        const closeChat = document.getElementById('closeChat');
        function addChatMessage(text, isUser) { const msg = document.createElement('div'); msg.className = `message ${isUser ? 'user' : 'bot'}`; msg.innerHTML = text; chatMessages.appendChild(msg); chatMessages.scrollTop = chatMessages.scrollHeight; }
        async function getBotReply(msg) { const lower = msg.toLowerCase(); if (lower.includes('product')) return `🛍️ We have 46 products! Click any product card to see full details, description, stock, and add to cart.`; if (lower.includes('order')) return `📦 You haven't placed any orders yet. Browse our products and make your first purchase!`; if (lower.includes('discount')) return `🎉 First order gets 50% OFF automatically at checkout!`; if (lower.includes('support')) return `📞 You can reach us at +91 1800-123-4567 or email support@earlybird.com. We're here to help!`; if (lower.includes('profile')) return `👤 Your business profile shows your registered details. You can update it from the Profile section.`; return `✨ I can help with products, orders, support, or your profile. What would you like to know?`; }
        async function handleChatSend() { const msg = chatInput.value.trim(); if (!msg) return; addChatMessage(msg, true); chatInput.value = ''; const reply = await getBotReply(msg); addChatMessage(reply, false); }
        if (sendChat) sendChat.addEventListener('click', handleChatSend);
        if (chatInput) chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleChatSend(); });
        if (chatToggle) chatToggle.addEventListener('click', () => { chatWindow.style.display = chatWindow.style.display === 'none' ? 'flex' : 'none'; });
        if (closeChat) closeChat.addEventListener('click', () => { chatWindow.style.display = 'none'; });
        if (document.getElementById('openChatFromSupport')) document.getElementById('openChatFromSupport').onclick = () => { chatWindow.style.display = 'flex'; };

        // Event bindings
        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('mobile-open'));
        document.getElementById('userDropdownBtn')?.addEventListener('click', (e) => { e.stopPropagation(); document.getElementById('userMenuPanel').classList.toggle('hidden'); });
        document.getElementById('productSearch')?.addEventListener('input', (e) => { currentSearch = e.target.value; filterAndDisplayProducts(); });
        document.getElementById('categoryFilter')?.addEventListener('change', (e) => { currentCategory = e.target.value; filterAndDisplayProducts(); });
        document.getElementById('sortBy')?.addEventListener('change', (e) => { currentSort = e.target.value; filterAndDisplayProducts(); });

        document.addEventListener('DOMContentLoaded', async () => {
            // Secure Access Check
            if (!implementAccess()) return;
            if (!(await validateSession())) return;

            loadUserData();

            // Handle URL parameters for direct section/category access
            const urlParams = new URLSearchParams(window.location.search);
            const sectionParam = urlParams.get('section');
            const categoryParam = urlParams.get('category');

            if (categoryParam && categoryParam !== 'undefined') {
                currentCategory = categoryParam;
                const catFilter = document.getElementById('categoryFilter');
                if (catFilter) catFilter.value = categoryParam;
            }

            filterAndDisplayProducts();
            updateCartUI();

            if (sectionParam) {
                showSection(sectionParam);
            } else {
                showSection('overview');
            }
            updateOverviewStats();

            window.showSection = showSection;
            window.goToPaymentFromCart = goToPaymentFromCart;

            // Close modals when the Escape key is pressed
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    closeModal();
                    closeSecurityModal();
                }
            });

            let ctx = document.getElementById('revenueChart')?.getContext('2d');
            if (ctx) new Chart(ctx, { type: 'bar', data: { labels: ['Jan', 'Feb', 'Mar'], datasets: [{ label: 'Spend (₹)', data: [5200, 8900, 14300], backgroundColor: '#F97316' }] } });

            // Sales by Category Chart with Visual Legend Implementation
            let catCtx = document.getElementById('categoryChart')?.getContext('2d');
            if (catCtx) {
                const categories = [
                    { name: 'Snacks', value: 35, img: 'https://www.eatthis.com/wp-content/uploads/sites/4/2024/06/unhealthiest-snacks-on-the-planet.jpg?quality=82&strip=1', color: '#F97316' },
                    { name: 'Electronics', value: 25, img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop', color: '#3B82F6' },
                    { name: 'Clothing', value: 20, img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=100&h=100&fit=crop', color: '#8B5CF6' },
                    { name: 'Home', value: 15, img: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=100&h=100&fit=crop', color: '#10B981' },
                    { name: 'Other', value: 5, img: 'https://placehold.co/100x100?text=Misc', color: '#94A3B8' }
                ];

                new Chart(catCtx, {
                    type: 'doughnut',
                    data: {
                        labels: categories.map(c => c.name),
                        datasets: [{
                            // Show empty chart structure for new users
                            data: isFirstOrder ? [0, 0, 0, 0, 1] : categories.map(c => c.value),
                            backgroundColor: categories.map(c => c.color),
                            borderWidth: 0,
                            hoverOffset: 10,
                            cutout: '70%'
                        }]
                    },
                    options: {
                        plugins: { legend: { display: false } },
                        maintainAspectRatio: false
                    }
                });

                const legend = document.getElementById('categoryLegend');
                if (legend) {
                    legend.innerHTML = categories.map(c => `
                        <div class="flex items-center gap-3 p-2 rounded-xl bg-gray-50 border border-gray-100 hover:border-orange-200 transition group">
                            <img src="${c.img}" class="w-8 h-8 md:w-10 md:h-10 rounded-lg object-cover shadow-sm border border-white flex-shrink-0 group-hover:scale-110 transition-transform" onerror="this.src='https://placehold.co/400x300?text=Cat'">
                            <div class="min-w-0">
                                <p class="text-[10px] md:text-xs font-bold text-gray-800 truncate">${c.name}</p>
                                <p class="text-[9px] text-gray-500 font-medium">${c.value}% sales</p>
                            </div>
                        </div>
                    `).join('');
                }
            }
        });
    
