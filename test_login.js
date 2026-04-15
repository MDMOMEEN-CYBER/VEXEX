async function testLogin() {
    try {
        console.log("Testing momeen login...");
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: '1234567890', password: '1234' })
        });
        const data = await res.json();
        console.log("Status:", res.status, "Data:", data);
    } catch (err) {
        console.error("Error momeen:", err);
    }

    try {
        console.log("\nTesting faru login...");
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: '1234567801', password: '1234' })
        });
        const data = await res.json();
        console.log("Status:", res.status, "Data:", data);
    } catch (err) {
        console.error("Error faru:", err);
    }
}

testLogin();
