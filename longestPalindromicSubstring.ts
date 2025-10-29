const inputString = "babad";

const pal = (str: string): string => {
    let subStr: any[] = []
    let longestPal: string = '';

    for (let i = 0; i < str.length; i++) {
        for (let j = i; j < str.length; j++) {
            subStr.push(str.substring(i, j + 1));
            console.log(subStr[subStr.length - 1]);
            if (subStr[subStr.length - 1] === subStr[subStr.length - 1].split('').reverse().join('')) {
                console.log(`Found palindrome: ${subStr[subStr.length - 1]}`);
                longestPal = subStr[subStr.length - 1].length > longestPal.length ? subStr[subStr.length - 1] : longestPal;
            }

        }

    }

    console.log(`Longest palindromic substring: ${longestPal}`);

    return longestPal;
}

pal(inputString);