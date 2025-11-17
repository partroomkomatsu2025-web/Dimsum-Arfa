// script.js
const prices = {
    "dimsumS": 10000,
    "dimsumL": 20000,
    "dimsumXL": 28000
};

let quantities = {
    "dimsumS": 0,
    "dimsumL": 0,
    "dimsumXL": 0
};

// Fungsi untuk menghitung total harga
function updateTotal() {
    const total = (quantities.dimsumS * prices.dimsumS) + 
                  (quantities.dimsumL * prices.dimsumL) + 
                  (quantities.dimsumXL * prices.dimsumXL);
    document.getElementById('total').textContent = `Rp${total.toLocaleString()}`;
}

// Fungsi untuk menambah dan mengurangi jumlah pemesanan
document.querySelectorAll('.increase').forEach(button => {
    button.addEventListener('click', () => {
        const product = button.getAttribute('data-product');
        quantities[product]++;
        document.getElementById(product).textContent = quantities[product];
        updateTotal();
    });
});

document.querySelectorAll('.decrease').forEach(button => {
    button.addEventListener('click', () => {
        const product = button.getAttribute('data-product');
        if (quantities[product] > 0) {
            quantities[product]--;
            document.getElementById(product).textContent = quantities[product];
            updateTotal();
        }
    });
});

// Fungsi untuk checkout (menghubungkan ke WhatsApp)
document.getElementById('checkout').addEventListener('click', () => {
    const total = (quantities.dimsumS * prices.dimsumS) + 
                  (quantities.dimsumL * prices.dimsumL) + 
                  (quantities.dimsumXL * prices.dimsumXL);
    const message = `Halo, saya ingin memesan Dimsum dengan jumlah berikut:\n` +
                    `Dimsum S (2 pcs): ${quantities.dimsumS} pcs\n` +
                    `Dimsum L (4 pcs): ${quantities.dimsumL} pcs\n` +
                    `Dimsum XL (6 pcs): ${quantities.dimsumXL} pcs\n` +
                    `Total Pembayaran: Rp${total.toLocaleString()}`;

    const whatsappUrl = `https://wa.me/081381447246?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
});
