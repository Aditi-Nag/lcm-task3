const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

function getGCD(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

app.get('/joynag151_gmail_com', (req, res) => {
    const xStr = req.query.x;
    const yStr = req.query.y;

    res.setHeader('Content-Type', 'text/plain');


    const naturalNumberRegex = /^[1-9]\d*$/;

    if (!xStr || !yStr || !naturalNumberRegex.test(xStr) || !naturalNumberRegex.test(yStr)) {
        return res.send('NaN');
    }

    const x = BigInt(xStr);
    const y = BigInt(yStr);
    

    const gcd = BigInt(getGCD(Number(x % 1000000007n), Number(y % 1000000007n))); 
    
   
    const numX = Number(xStr);
    const numY = Number(yStr);
    const numGcd = getGCD(numX, numY);
    const lcm = (numX * numY) / numGcd;

    return res.send(lcm.toString());
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});