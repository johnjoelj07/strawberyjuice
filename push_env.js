const { execSync } = require('child_process');

const envs = {
    NEXT_PUBLIC_SUPABASE_URL: "https://eiiehfredtilxgnespzj.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpaWVoZnJlZHRpbHhnbmVzcHpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0NDg5MTEsImV4cCI6MjA5MDAyNDkxMX0.R0xeqXj0QiFL-wCjcYAK74nIWsSTDhR0PxgB3rHNdE4",
    RAZORPAY_KEY_ID: "rzp_test_SYHsAgLKd3htoD",
    RAZORPAY_KEY_SECRET: "5YWoId5wXCyLq2a4o7QRczgU"
};

for (const [key, value] of Object.entries(envs)) {
    console.log(`Adding ${key}...`);
    try {
        execSync(`npx vercel env rm ${key} production -y`, { stdio: 'ignore' });
    } catch (e) { }
    execSync(`npx vercel env add ${key} production`, { input: value, stdio: ['pipe', 'inherit', 'inherit'] });
}
console.log("Environment variables uploaded successfully.");
