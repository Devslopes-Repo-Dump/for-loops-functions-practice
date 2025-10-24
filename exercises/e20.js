
// EXERCISE 20
// Return and array of 2 arrays
// (1 - an array of names that contain "a" in name, 2 - an array of names that don't have 'a' in name)
// separateNamesWithAFromRest(["jon", "alice", "andrew", "mark", "jimmy"]) -> [["alice", "andrew", "mark"], ["jon", "jimmy"]]

export function separateNamesWithAFromRest(array) {
  // Your code goes here...
  let newArr = [[],[]];
  for (let item of array) {
    let isAIn = false;
    for (let letter of item) {
      if (letter === 'a') {
        isAIn = true;
      }
    }
    if (isAIn) {
      newArr[0][newArr[0].length] = item;
    } else {
      newArr[1][newArr[1].length] = item;
    }
  }
  return newArr;
}


// === TEST YOURSELF ===
// Once you're finished run the test with "npm run test-20"
// If the test has all tests passed, switch to the next exercise file
// If any of the tests fails, refactor the code and run the test command after you've fixed the function
