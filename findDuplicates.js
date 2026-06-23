const arr = [1, 2, 3, 2, 4, 5, 1];
  let duplicates = [];

  for (let i = 0; i < arr.length; i++) {

    for (let j = i + 1; j < arr.length; j++) {

      if (arr[i] === arr[j]) {

        // Avoid adding duplicate again
        if (!duplicates.includes(arr[i])) {
          duplicates.push(arr[i]);
        }

      }

    }

  }

 console.log(duplicates);
 


