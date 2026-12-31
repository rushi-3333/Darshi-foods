/**
 * Darshi Foods - Cart (localStorage) and Order history
 * Items: { id, name, price, quantity, image? }
 */
var DarshiCart = (function () {
    var STORAGE_KEY = 'darshi_foods_cart';
    var HISTORY_KEY = 'darshi_order_history';

    function getCart() {
        try {
            var data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            return [];
        }
    }

    function setCart(items) {
        sessionStorage.removeItem('order-key');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        updateCartCount();
    }

    function addItem(name, price, quantity, image) {
        if (quantity === undefined) quantity = 1;
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) return false;
        price = parseFloat(price) || 0;
        var id = (name + '_' + price).replace(/\s+/g, '-');
        var cart = getCart();
        var found = cart.find(function (item) { return item.id === id; });
        if (found) {
            if (found.quantity + quantity > 999) return false;
            found.quantity += quantity;
        } else {
            cart.push({ id: id, name: name, price: price, quantity: quantity, image: image || '' });
        }
        setCart(cart);
        return cart;
    }

    function removeItem(id) {
        var cart = getCart().filter(function (item) { return item.id !== id; });
        setCart(cart);
        return cart;
    }

    function updateQuantity(id, quantity) {
        if (!Number.isInteger(quantity) || quantity > 999) return false;
        if (quantity < 1) return removeItem(id);
        var cart = getCart();
        var item = cart.find(function (i) { return i.id === id; });
        if (item) {
            item.quantity = quantity;
            setCart(cart);
        }
        return cart;
    }

    function getSubtotal() {
        return getCart().reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);
    }

    function getGSTRate() {
        return 5; // 5% GST
    }

    function getGST() {
        return (getSubtotal() * getGSTRate()) / 100;
    }

    function getTotal() {
        return getSubtotal() + getGST();
    }

    function getTotalItems() {
        return getCart().reduce(function (sum, item) { return sum + item.quantity; }, 0);
    }

    function updateCartCount() {
        var n = getTotalItems();
        document.querySelectorAll('.cart_count').forEach(function (el) {
            el.textContent = n;
            el.style.display = n > 0 ? 'inline-flex' : 'none';
        });
    }

    function saveOrderToHistory(orderId, orderData) {
        try {
            var history = getOrderHistory();
            orderData.id = orderId;
            orderData.date = orderData.date || new Date().toISOString();
            orderData.status = orderData.status || 'packing';
            history.unshift(orderData);
            localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        } catch (e) {}
    }

    function getOrderHistory() {
        try {
            var data = localStorage.getItem(HISTORY_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            return [];
        }
    }

    return {
        getCart: getCart,
        setCart: setCart,
        addItem: addItem,
        removeItem: removeItem,
        updateQuantity: updateQuantity,
        getSubtotal: getSubtotal,
        getGST: getGST,
        getGSTRate: getGSTRate,
        getTotal: getTotal,
        getTotalItems: getTotalItems,
        updateCartCount: updateCartCount,
        saveOrderToHistory: saveOrderToHistory,
        getOrderHistory: getOrderHistory
    };
})();
