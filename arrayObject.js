const users = [
  {
    id: 1,
    name: "John",
    expense: [
      { id: 1, amount: 100 },
      { id: 2, amount: 200 }
    ]
  },
  {
    id: 2,
    name: "Alice",
    expense: [
      { id: 1, amount: 300 },
      { id: 2, amount: 500 },
      { id: 3, amount: 250 }
    ]
  },
  {
    id: 3,
    name: "Bob",
    expense: [
      { id: 1, amount: 150 },
      { id: 2, amount: 400 },
      { id: 3, amount: 100 }
    ]
  }
];


const totalExpenses = users.map(user => {
  const totalAmount = user.expense.reduce((sum, expense) => sum + expense.amount, 0);
  return {
    id: user.id,
    name: user.name,
    totalExpense: totalAmount
  };
});

console.log(totalExpenses);
