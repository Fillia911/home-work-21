// 1
const movie = {
  title: 'Inception',
  director: 'Christopher Nolan',
  year: 2010,
  details: {
    genre: 'Sci-Fi',
    duration: 148,
    rating: 8.8,
  },
};

const {
  title,
  director: directorName,
  year,
  details: { genre, rating },
  country = 'Unknown',
} = movie;

console.log(title, directorName, year, genre, rating, country);

// 2
const frontend = ['HTML', 'CSS', 'JavaScript'];
const backend = ['Node.js', 'Express', 'MongoDB'];

const frontendCopy = [...frontend];
console.log(frontendCopy);

const fullStack = [...frontend, ...backend];
console.log(fullStack);

const fullStackResume = ['Git', ...fullStack, 'Docker'];
console.log(fullStackResume);

frontend.push(...backend);

// 3
const order = {
  id: 105,
  customer: 'Olha',
  product: 'Laptop',
  price: 1200,
  discount: 100,
  status: 'completed',
  delivery: 'Nova Poshta',
};

const { id, customer, product, ...additionalInfo } = order;

console.log(additionalInfo);

function calculateTotal(...numbers) {
  let result = 0;

  for (const num of numbers) {
    result += num;
  }

  return result;
}

console.log(calculateTotal(2, 3));
console.log(calculateTotal(2, 3, 1, 2));
console.log(calculateTotal(2, 3, 1, 2, 7));

// 4
const calculateDiscount = (price, discount) => price - discount;

const getInitials = (firstName, lastName) => {
  return (
    firstName.charAt(0).toUpperCase() +
    '.' +
    lastName.charAt(0).toUpperCase() +
    '.'
  );
};

const createUser = (name, age, city) => {
  return {
    name,
    age,
    city,
  };
};

console.log(calculateDiscount(10, 2.5));
console.log(calculateDiscount(50, 25));

console.log(getInitials('Bob', 'Milan'));
console.log(getInitials('Jacob', 'Miller'));

console.log(createUser('Andrea', 18, 'Brooklyn'));
console.log(createUser('Nick', 50, 'Washington'));

// 5
const showHotMessage = () => 'Hot';
const showColdMessage = () => 'Cold';

function checkTemperature(temp, onHot, onCold) {
  console.log(`${temp >= 25 ? onHot() : onCold()}`);
}

checkTemperature(33, showHotMessage, showColdMessage);
checkTemperature(
  25,
  function () {
    return 'Anonim Hot';
  },
  () => 'Anonim Cold'
);
checkTemperature(22, showHotMessage, showColdMessage);
checkTemperature(
  17,
  function () {
    return 'Anonim Hot';
  },
  () => 'Anonim Cold'
);
