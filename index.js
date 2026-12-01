const express = require('express');
const crypto = require('crypto');
const app = express();
const PORT = process.env.PORT || 3000;

const activeKeys = new Map();

app.get('/', (req, res) => {
    res.send('Key System is Online! Go to /getkey to get a key.');
});

app.get('/getkey', (req, res) => {
    const newKey = crypto.randomBytes(8).toString('hex').toUpperCase();
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; 
    activeKeys.set(newKey, expiresAt);

    res.send(`
        <html>
            <body style="font-family: sans-serif; text-align: center; margin-top: 50px; background: #121212; color: white;">
                <h2>Your Access Key</h2>
                <p style="font-size: 24px; background: #222; padding: 15px; display: inline-block; border-radius: 8px;">
                    <strong>${newKey}</strong>
                </p>
                <p>Valid for 24 hours.</p>
            </body>
        </html>
    `);
});

app.get('/verify', (req, res) => {
    const userKey = req.query.key;
    if (!userKey || !activeKeys.has(userKey)) {
        return res.json({ valid: false, message: "Invalid key." });
    }
    if (Date.now() > activeKeys.get(userKey)) {
        activeKeys.delete(userKey);
        return res.json({ valid: false, message: "Key expired." });
    }
    return res.json({ valid: true, message: "Key accepted!" });
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
