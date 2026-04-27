const Razorpay = require('razorpay');

const instance = new Razorpay({
    key_id: 'rzp_test_SYHsAgLKd3htoD',
    key_secret: '5YWoId5wXCyLq2a4o7QRczgU'
});

async function run() {
    try {
        const link = await instance.paymentLink.create({
            amount: 100, // 1 INR
            currency: "INR",
            accept_partial: false,
            first_min_partial_amount: 100,
            description: "UPI specific",
            customer: {
                name: "Test User",
                email: "test@example.com"
            },
            notify: {
                sms: false,
                email: false
            },
            reminder_enable: false,
            notes: { test: "upi" },
            options: {
                checkout: {
                    method: {
                        netbanking: "0",
                        card: "0",
                        upi: "1",
                        wallet: "0"
                    }
                }
            }
        });
        console.log("Link Created:", link.id, link.short_url);
    } catch (e) {
        console.error("SDK Error:", e);
    }
}
run();
