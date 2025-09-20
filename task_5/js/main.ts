// Task 11: Brand convention & Nominal typing

// MajorCredits interface with brand property
interface MajorCredits {
  credits: number;
  _brand: 'MajorCredits';
}

// MinorCredits interface with brand property
interface MinorCredits {
  credits: number;
  _brand: 'MinorCredits';
}

// sumMajorCredits function
function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return {
    credits: subject1.credits + subject2.credits,
    _brand: 'MajorCredits'
  };
}

// sumMinorCredits function
function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return {
    credits: subject1.credits + subject2.credits,
    _brand: 'MinorCredits'
  };
}

// Example usage
const major1: MajorCredits = { credits: 3, _brand: 'MajorCredits' };
const major2: MajorCredits = { credits: 4, _brand: 'MajorCredits' };
const minor1: MinorCredits = { credits: 2, _brand: 'MinorCredits' };
const minor2: MinorCredits = { credits: 1, _brand: 'MinorCredits' };

console.log('Sum of major credits:', sumMajorCredits(major1, major2));
console.log('Sum of minor credits:', sumMinorCredits(minor1, minor2));
