// Question 1: First Non-Repeating Character
const firstUnique = (value) => {
  for (let x of value) {
    if (value.indexOf(x) === value.lastIndexOf(x)) {
      return x;
    }
  }
  return null;
};

// Question 2: desired Non-Repeating Character based on position
const unique = (value, position) => {
  let result = "";
  for (let x of value) {
    if (value.indexOf(x) === value.lastIndexOf(x)) {
      result += x;
    }
  }
  if (result) return result.charAt(position - 1);
  return null;
};

const uniqueArray = (value, position) => {
  let result = [];
  for (let x of value) {
    if (value.indexOf(x) === value.lastIndexOf(x)) {
      result.push(x);
    }
  }
  if (result) return result[position - 1];
  return null;
};

// console.log(firstUnique("aabbcdde")); // "c"
// console.log(firstUnique("aabb")); // null
// console.log(firstUnique("swiss")); // "w"
// console.log(firstUnique("abc")); // "a"
// console.log(unique("aabbcdde", 2)); // "e"
// console.log(unique("aabb", 1)); // null
// console.log(unique("swiss", 1)); // "w"
// console.log(unique("abc", 3)); // "c"
// console.log(firstUnique(["a", "a", "b", "b", "c", "d", "d", "e"])); // "c"
// console.log(uniqueArray(["a", "a", "b", "b", "c", "d", "d", "e", "f"], 3)); // "f"

// Question 3: remove duplicates
const removeDuplicates = (value) => {
  let result = "";
  for (let x of value) {
    if (!result.includes(x)) {
      result += x;
    }
  }
  if (result) return result;
  return null;
};

// console.log(removeDuplicates("aabbcdde")); // "abcde"
// console.log(removeDuplicates("aabb")); // "ab"
// console.log(removeDuplicates("swiss")); // "swi"

// Question 3: First Repeating Character
const firstRepeat = (value) => {
  for (let x of value) {
    if (value.indexOf(x) !== value.lastIndexOf(x)) {
      return x;
    }
  }
  return null;
};

// Question 4: desired Repeating Character based on position
const repeat = (value, position) => {
  let result = "";
  for (let x of value) {
    if (value.indexOf(x) !== value.lastIndexOf(x)) {
      if (!result.includes(x)) result += x;
    }
  }
  if (result.length >= position) return result.charAt(position - 1);
  return null;
};

// console.log(firstRepeat("aabbcdde")); // "a"
// console.log(firstRepeat("aabb")); // "a"
// console.log(firstRepeat("swiss")); // "s"
// console.log(firstRepeat("abc")); // null
// console.log(repeat("aabbcdde", 3)); // "d"
// console.log(repeat("aabb", 2)); // "b"
// console.log(repeat("swiss", 2)); // null
// console.log(repeat("abc", 1)); // null

// Question 5: Find the largest number.
const largest = (value) => {
  return value.reduce((acc, x) => {
    if (acc < x) acc = x;
    return acc;
  }, 0);
};

// console.log(largest([10, 25, 45, 15, 40, 0, 30]));

// Question 5: Find the second-largest number.
const secondLargest = (value) => {
  let first = -Infinity;
  let second = -Infinity;
  for (let x of value) {
    if (x > first) {
      second = first;
      first = x;
    } else if (second < x && x < first) {
      second = x;
    }
  }
  return second;
};

// console.log(secondLargest([10, 25, 45, 15, 40, 0, 30]));

// Question 6: Count character occurrences.

const countCharacter = (value) => {
  let result = {};
  for (let x of value) {
    result[x] = result[x] ? result[x] + 1 : 1;
  }
  return result;
};

// console.log(countCharacter("aabbcdde"));

// Question 7: Group an array of objects.
const employees = [
  { name: "Arun", department: "IT" },
  { name: "Priya", department: "HR" },
  { name: "Kumar", department: "IT" },
  { name: "Divya", department: "HR" },
  { name: "Rahul", department: "Finance" },
];

const groupByDepartment = (values) => {
  let result = {};
  for (let employee of employees) {
    const department = employee.department;
    if (!result[department]) result[department] = [];
    result[department].push(employee);
  }
  return result;
};

// console.log(groupByDepartment(employees));

// Question 8: Fetch API data with loading and error handling.
const FetchData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    try {
      setLoading(true);
      setError(""); // important to undo previous error message
      const response = await axios.get("/hjhj");
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); //setLoading inside finally is enough
    }
  };

  // return (
  //   <div>
  //     <button onClick={handleClick} disabled={loading}>
  //       {loading ? "Loading..." : "Fetch Data"}
  //     </button>
  //     {error && <p>Error: {error}</p>}
  //     {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
  //   </div>
  // );
};

// When use api call?😎
// API call on button click - Event handler
// Fetch automatically on mount / when dependency changes - useEffect
// Cache and manage server data - RTK Query

// Question 9: Implement useDebounce.

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  const timerRef = useRef(null);
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(timerRef);
  }, [value, delay]);
  return debouncedValue;
};

//Question 10: Flatten nested array
const flattenArray = (value) => {
  return value.reduce(
    (acc, x) => acc.concat(Array.isArray(x) ? flattenArray(x) : x),
    [],
  );
};

// console.log(flattenArray([["as", "ss"], ["dd", "ff"], "gg", ["hh", "jj"]]));

//Question 11: reverse string
const reverseString = (value) => {
  let valArray = [...value];
  return valArray.reduce(
    (acc, _, index, arr) => acc.concat(arr[arr.length - index - 1]),
    "", //instead of [] use it no need of res.join('');
  );
  // return res.join("");
};

// console.log(reverseString("hello"));

//Question 12: reverse string
const reverseString1 = (value) => {
  let valArray = [...value];
  return valArray.reduceRight(
    (acc, x) => acc.concat(x),
    "", //instead of [] use it no need of res.join('');
  );
  // return res.join("");
};

// console.log(reverseString1("hello"));

//Question 13: Palindrome
const palindrome = (value) => {
  let valArray = [...value];
  return valArray.every(
    (x, index) => x === valArray[valArray.length - index - 1],
    [],
  );
};

// console.log(palindrome("racecar"));

//Question 12: Armstrong

const armStrong = (value) => {
  const inpArray = String(value).split("");
  const power = inpArray.length;
  const res = inpArray.map((x) => x ** power).reduce((acc, y) => acc + y);
  return res === value ? true : false;
};

// console.log(armStrong(153));
// console.log(armStrong(9474));

const isPrime = (inp) => {
  if (inp < 2) return "Not a prime";
  for (let i = 2; i <= Math.sqrt(inp); i++) {
    if (inp % i === 0) return "Not a prime";
  }
  return "prime";
};

// console.log(isPrime(0)); // false
// console.log(isPrime(1)); // false
// console.log(isPrime(4)); // false
// console.log(isPrime(7)); // true
// console.log(isPrime(9)); // false
// console.log(isPrime(11)); // true

const missing = (inp) => {
  const start = inp[0];
  const end = inp[inp.length - 1];
  console.log(start, end);
  const expected = ((start + end) * (end - start + 1)) / 2;
  const sum = inp.reduce((acc, x) => acc + x);
  console.log(sum);
  return expected - sum;
};

const missing1 = (inp) => {
  let start = inp[0];
  let end = inp[inp.length - 1];
  console.log(start, end);
  let result = [];
  for (let i = start; i <= end; i++) {
    console.log;
    if (!inp.includes(i)) result.push(i);
  }
  return result;
};

console.log(missing1([61, 62, 63, 64, 76, 77]));
