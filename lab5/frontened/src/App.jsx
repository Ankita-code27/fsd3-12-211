import MyButton from "./MyButton";

const User = () => {
  const data = {
    name: "Ankita Kumari Gupta",
    age: 19,
    isAdmin: false,
    theme: "dark",
  };

  return (
    <>
      <h1>Name : {data.name}</h1>
      <h2>Age: {data.age}</h2>
    </>
  );
};

const Book = (props) => {
  return (
    <>
      <h1>Book Name: {props.name}</h1>
      <h2>Price: {props.price}</h2>
      <h3>Author: {props.author}</h3>
    </>
  );
};

function App() {
  const bookData = [
    {
      name: "Let Us Java",
      author: "Yashwant Kanitkar",
      price: 750,
    },
    {
      name: "Let Us React",
      author: "Vikash Kanitkar",
      price: 950,
    },
    {
      name: "Let Us NodeJs",
      author: "Suresh Kanitkar",
      price: 650,
    },
  ];

  return (
    <>
      <MyButton />
    </>
  );
}

export default App;
