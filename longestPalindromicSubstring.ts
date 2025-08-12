const s = "babad";

const pal = (str: string): string => {
    let subStr: [string];

    for (let i = 0; i < str.length; i++) {
        console.log(str.split(s, i));


    }

    return s
}
