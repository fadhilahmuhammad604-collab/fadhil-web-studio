"use strict";

const packageSelect = document.getElementById("package");
const totalElement = document.getElementById("total");

let transactions = [];

function rupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

packageSelect.addEventListener("change", () => {
    totalElement.textContent = rupiah(
        Number(packageSelect.value)
    );
});

document.getElementById("payButton").addEventListener("click", () => {

    const customer = document.getElementById("customer").value.trim();
    const email = document.getElementById("email").value.trim();
    const method = document.getElementById("method").value;

    const price = Number(packageSelect.value);

    if (!customer || !email) {
        alert("Nama dan email wajib diisi!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Format email tidak valid!");
        return;
    }

    const transaction = {
        id: "DEMO-" + Date.now(),
        customer,
        email,
        price,
        method,
        packageName: packageSelect.options[
            packageSelect.selectedIndex
        ].text,
        status: "SIMULASI BERHASIL",
        date: new Date().toLocaleString("id-ID")
    };

    transactions.unshift(transaction);

    showReceipt(transaction);
    showHistory();
});

function showReceipt(data) {

    document.getElementById("receipt").hidden = false;

    document.getElementById("receiptContent").innerHTML = `
        <p><b>ID:</b> ${escapeHTML(data.id)}</p>
        <p><b>Pelanggan:</b> ${escapeHTML(data.customer)}</p>
        <p><b>Email:</b> ${escapeHTML(data.email)}</p>
        <p><b>Paket:</b> ${escapeHTML(data.packageName)}</p>
        <p><b>Metode:</b> ${escapeHTML(data.method)}</p>
        <p><b>Total:</b> ${rupiah(data.price)}</p>
        <p><b>Status:</b> ${data.status}</p>
        <p><b>Tanggal:</b> ${escapeHTML(data.date)}</p>
        <hr>
        <p><b>PERHATIAN:</b> Ini invoice simulasi, bukan bukti pembayaran asli.</p>
    `;

    document.getElementById("receipt").scrollIntoView({
        behavior: "smooth"
    });
}

function showHistory() {

    const history = document.getElementById("history");

    history.innerHTML = transactions.map(item => `
        <div>
            <hr>
            <p><b>${escapeHTML(item.id)}</b></p>
            <p>${escapeHTML(item.customer)}</p>
            <p>${rupiah(item.price)}</p>
            <p>${item.status}</p>
        </div>
    `).join("");
}
