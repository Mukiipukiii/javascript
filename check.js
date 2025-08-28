function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("mango"));

function countNumber(str) {
  return str.length;
}

function capitalWord(str) {
  return str.toUpperCase();
}
console.log(capitalWord("mango"));

random = [12, 12, 45, 6, 92];
function maxandMin(arr) {
  max = Math.max(...random);
  min = Math.min(...random);
  return max && min;
}
console.log(max); //did not work
