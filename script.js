// Write It Yourself

//3.1
function square(n) {
    return n * n;
}

console.log(square(0));

//3.2
function minutesToSeconds(mins) {
    return mins * 60;
}

console.log(minutesToSeconds(90));

//3.3
function buildFullName(title = null, firstName, lastName) {
    if (title) {
        return `${title} ${firstName} ${lastName}`;
    } else {
        return `${firstName} ${lastName}`;
    }
}
console.log(buildFullName("Dr.", "Jane", "Smith"));

//3.4
function canVote(age) {
    if (age >= 18) {
        return "Yes you can vote!";
    }
    else {
        "Not yet eligible."
    }
}

console.log(canVote(18));




//Challenge Problems

//Challenge 4.1
function applyDiscount(originalPrice, discountPercent) {
    return originalPrice *= (1 - discountPercent / 100).toFixed(2);
}

console.log(applyDiscount(100, 20));

//Challenge 4.2

function fizzBzz(n) {
    if (n % 3 === 0) {
        return "Fizz";
    }
    else if (n % 5 === 0) {
        return "Buzz";
    }
    else if (n % 3 === 0 && n % 5 === 0) {
        return "FizzBuzz";
    }
    else {
        return n;
    }
}

console.log(fizzBzz(15));