function checkEvenAndPrime(num: number): void {
  // 1. Check Even or Odd
  if (num % 2 === 0) {
    console.log(num + " is Even");
  } else {
    console.log(num + " is Odd");
  }

  // 2. Check Prime
  let isPrime: boolean = true;

  if (num <= 1) {
    isPrime = false;
  } else {
    for (let i = 2; i <= num / 2; i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
  }

  if (isPrime) {
    console.log(num + " is a Prime number");
  } else {
    console.log(num + " is NOT a Prime number");
  }
}

// Example Usage:
checkEvenAndPrime(2);
checkEvenAndPrime(7);
checkEvenAndPrime(10);