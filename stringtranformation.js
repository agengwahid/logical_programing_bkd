//String Tranformation

function transformString(str, operation) {
    switch(operation) {
        case 'uppercase':
            return str.toUpperCase();
        case 'lowercase':
            return str.toLowerCase();
        case 'reverse':
            return str.split('').reverse().join('');
        case 'duplicateCharacters':
            return str.split('').map(char => char + char).join('');
        default:
            return str;
    }
}

console.log(transformString("Hello World", "uppercase")); // Output: "HELLO WORLD"s
console.log(transformString("Hello World", "lowercase")); // Output: "hello world"
console.log(transformString("Hello World", "reverse")); // Output: "dlroW olleH"
console.log(transformString("Hello World", "duplicateCharacters")); // Output: "HHeelllloo  WWoorrlldd"
