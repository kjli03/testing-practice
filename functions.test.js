const { capitalize, reverseString, calculator, caesarCipher, analyzeArray } = require('./functions');

test('capitalizes hello to Hello', () => {
    expect(capitalize("hello")).toBe("Hello");
});

test('capitalizes the quick brown fox... to The quick brown fox...', () => {
    expect(capitalize("the quick brown fox jumps over the lazy dog.")).toBe("The quick brown fox jumps over the lazy dog.");
});

test('reverses hello to olleh', () => {
    expect(reverseString("hello")).toBe("olleh");
});

test('reverses !dlroW olleH to Hello World!', () => {
    expect(reverseString("!dlroW olleH")).toBe("Hello World!");
});

test('adds 2 and 3', () => {
    expect(calculator.add(2, 3)).toBe(5);
});

test('adds -20 and 5', () => {
    expect(calculator.add(-20, 5)).toBe(-15);
});

test('subtracts -8 and 6', () => {
    expect(calculator.subtract(-8, 6)).toBe(-14);
});

test('subtracts 5 and 4', () => {
    expect(calculator.subtract(5, 4)).toBe(1);
});

test('multiplies 2 and 3', () => {
    expect(calculator.multiply(2, 3)).toBe(6);
});

test('multiplies -8 and 6', () => {
    expect(calculator.multiply(-8, 6)).toBe(-48);
});

test('divides 5 and 2', () => {
    expect(calculator.divide(5, 2)).toBe(2.5);
});

test('divides 12 and 6', () => {
    expect(calculator.divide(12, 6)).toBe(2);
});

test('shifts xyz to abc', () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test('shifts Hello, World! to Khoor, Zruog!', () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test('analyzes array of numbers', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual(
        {
            average: 4,
            min: 1,
            max: 8,
            length: 6
        }
    );
});