function capitalize(string) {
    return string[0].toUpperCase() + string.slice(1);
};

function reverseString(string) {
    let answer = "";
    while (string.length > 0) {
        answer += string.charAt(string.length - 1);
        string = string.slice(0, -1);
    }
    return answer;
};

const calculator = {
    add(num1, num2) {
        return num1 + num2;
    },
    subtract(num1, num2) {
        return num1 - num2;
    },
    multiply(num1, num2) {
        return num1 * num2;
    },
    divide(num1, num2) {
        return num1 / num2;
    }
};

function caesarCipher(string, shifter) {
    // for each char in string, check if between ascii vals 65 - 90 for caps and 97 - 122 for lower
    let encoded = "";
    for (let i = 0; i < string.length; i++) {
        let ascii = string.charCodeAt(i);
        if (ascii >= 65 && ascii <= 90) {
            let newAscii = 65 + ((ascii + shifter - 65) % 26);
            encoded += String.fromCharCode(newAscii);
        }
        else if (ascii >= 97 && ascii <= 122) {
            let newAscii = 97 + ((ascii + shifter - 97) % 26);
            encoded += String.fromCharCode(newAscii);
        }
        else {
            encoded += string.charAt(i);
            console.log("HMM: " + string.charCodeAt(i) + string.charAt(i));
        }
    }
    return encoded;
};

function analyzeArray(array) {
    let arrayMin = array[0];
    let arrayMax = array[0];
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        if (arrayMin > array[i]) {
            arrayMin = array[i];
        }
        if (arrayMax < array[i]) {
            arrayMax = array[i];
        }
        sum += array[i];
    }
    return { average: sum / array.length, min: arrayMin, max: arrayMax, length: array.length };
};

module.exports = {
    capitalize, reverseString, calculator, caesarCipher, analyzeArray
};
