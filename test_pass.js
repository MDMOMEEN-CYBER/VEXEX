const bcrypt = require('bcrypt');

const hashes = [
    '$2b$10$tDjqJXH2GjjHdOqE2Ul8LOk2sGVr.9em4cjboB5RIs2o.0r73GcGG',
    '$2b$10$SRHBx3nMqJG8T3oQYdOYc.lHZs3MfV9B0QVlg/PGZh/LrZNfJ2HXW'
];

const passwordsToTest = ['1234', '123456', '0000', '1111', '12345678', 'password', 'test', 'momeen', 'faru'];

async function testPasswords() {
    for (const hash of hashes) {
        console.log('Testing hash:', hash);
        for (const pass of passwordsToTest) {
            const match = await bcrypt.compare(pass, hash);
            if (match) {
                console.log('Match found! Password is:', pass);
                break;
            }
        }
    }
}
testPasswords();
