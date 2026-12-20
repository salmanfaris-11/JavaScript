let a = 100;
while (a >= 1) {
    if (a % 7 === 0) {
        console.log(a);
    }
    if (a === 7) {
        for (let i = 1;i <= 10; i++) {
            console.log(a + " x " + i + " = " + (a * i) + "\n");
        }
    }
    a--;
}