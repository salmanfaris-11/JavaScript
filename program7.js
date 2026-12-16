for (let i = 1; i <= 10; i++) {

    let row = "";

    for (let j = 1; j <= 10 - i; j++) {

        row = row + "  ";

    }

    for (let k = 1; k <= (1 * i - 1); k++) {

        row = row + "*   ";

    }

    console.log(row);

}