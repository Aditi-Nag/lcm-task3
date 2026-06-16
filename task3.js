const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

function getGCD(a, b) {
    while (b !==0){
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
    }
app.get('/joynag151_gmail_com' ,  (req , res)  =>   {
    const xStr = req.query.x;
    const yStr = req.query.y;

    const x = Number(xStr);
    const y = Number(yStr);

    if (!xStr || !yStr || isNaN(x) || isNaN(y) || x <= 0 || y <= 0 || !Number.isInteger(x) || !Number.isInteger(y)) {
        res.setHeader('Content-Type', 'text/plain');
        return res.send('NaN');
    }
    const lcm = (x * y) / getGCD(x, y);
    res.setHeader('Content-Type', 'text/plain');
    res.send(lcm.toString());
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);

});