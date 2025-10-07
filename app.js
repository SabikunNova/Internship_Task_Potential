function getEvenNumbers(arr) {
    let evenNumbers = [];
    for (let i = 0; i<arr.length; i++){
        if (arr[i] % 2 === 0){
            evenNumbers.push(arr[i]);
        }
    }
    return evenNumbers;
}
const numbers = [1,2,3,6,9,12,13,15,18,20];
const result = getEvenNumbers(numbers);
console.log("Even numbers:",result);