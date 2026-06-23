const originalArray = [
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 28,
    "isActive": true,
    "roles": ["admin", "editor"],
    "address": {
      "city": "Surat",
      "state": "Gujarat",
      "country": "India"
    }
  },
  {
    "id": 2,
    "name": "Bob Smith",
    "email": "bob@example.com",
    "age": 34,
    "isActive": false,
    "roles": ["viewer"],
    "address": {
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India"
    }
  },
  {
    "id": 3,
    "name": "Charlie Brown",
    "email": "charlie@example.com",
    "age": 25,
    "isActive": true,
    "roles": ["editor"],
    "address": {
      "city": "Bengaluru",
      "state": "Karnataka",
      "country": "India"
    }
  }
]


const copiedArray = structuredClone(originalArray);

console.log(copiedArray);

