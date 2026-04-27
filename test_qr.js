const btoa = (str) => Buffer.from(str).toString('base64');
const KEY = 'rzp_test_SYHsAgLKd3htoD';
const SECRET = '5YWoId5wXCyLq2a4o7QRczgU';
const auth = `Basic ${btoa(`${KEY}:${SECRET}`)}`;

async function test() {
    try {
        const res = await fetch('https://api.razorpay.com/v1/payments/qr_codes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': auth
            },
            body: JSON.stringify({
                type: 'upi_qr',
                name: 'Strawberry Juice',
                usage: 'single_use',
                fixed_amount: true,
                payment_amount: 100, // 1 INR
                description: 'Premium order',
                close_by: Math.round(Date.now() / 1000) + 60 * 15,
                notes: { test: '123' }
            })
        });

        const data = await res.json();
        console.log('CREATE:', data);

        if (data.id) {
            const statRes = await fetch(`https://api.razorpay.com/v1/payments/qr_codes/${data.id}/payments`, {
                headers: { 'Authorization': auth }
            });
            console.log('PAYMENTS:', await statRes.json());
        }

    } catch (err) {
        console.error(err);
    }
}
test();
