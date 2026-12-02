//Max Match

let str1 = "aku, kamu, dia, kami, kita , mereka, anak, orang, guru, murid, ibu, ayah, makan, minum, tidur, belajar, bermain, bekerja, membaca, menulis, sekolah, rumah, kantor, pasar, taman, bola, buku, meja, kursi, mobil, motor, pagi, siang, sore, malam, pergi, datang, pulang";

function findLongestWord(str) {
    let words = str.split(", ");
    let longestWord = "";
    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }
    return longestWord;
}

console.log(findLongestWord(str1));