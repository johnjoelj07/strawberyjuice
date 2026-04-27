const Razorpay = require('razorpay');

const instance = new Razorpay({
    key_id: 'rzp_test_SYHsAgLKd3htoD',
    key_secret: '5YWoId5wXCyLq2a4o7QRczgU'
});

async function run() {
    try {
        const qr = await instance.qrCode.create({
            type: "upi_qr",
            name: "Strawberry",
            usage: "single_use",
            fixed_amount: true,
            payment_amount: 100, // 1 INR
            description: "UPI Payment test",
            close_by: Math.round(Date.now() / 1000) + 60 * 15,
            notes: { note: "test" }
        });
        console.log("QR Created:", qr.id, qr.image_url);

        // Now test fetching the payments for this QR
        // Let's print out what methods are on instance.qrCode just to be absolutely sure
        console.log("Available qrCode methods:", Object.keys(instance.qrCode));

        const fetchRes = await instance.qrCode.fetch(qr.id);
        console.log("Fetch QR:", fetchRes.payments_amount_received);

    } catch (e) {
        console.error("SDK Error:", e);
    }
}
run();
