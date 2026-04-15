const fs = require("fs");

// ===== Sync =====
fs.writeFileSync("data.txt", "Hello Node\n");

let data = fs.readFileSync("data.txt", "utf-8");
console.log(data);

fs.appendFileSync("data.txt", "Learning FS Module\n");

data = fs.readFileSync("data.txt", "utf-8");
console.log(data);

fs.unlinkSync("data.txt");


// ===== Async =====
fs.writeFile("data.txt", "Hello Node\n", (err) => {
    if (err) return;

    fs.readFile("data.txt", "utf-8", (err, data) => {
        if (err) return;
        console.log(data);

        fs.appendFile("data.txt", "Learning FS Module\n", (err) => {
            if (err) return;

            fs.readFile("data.txt", "utf-8", (err, data) => {
                if (err) return;
                console.log(data);

                fs.unlink("data.txt", (err) => {
                    if (err) return;
                });
            });
        });
    });
});