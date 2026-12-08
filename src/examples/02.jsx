import { useQuery } from '@tanstack/react-query';
import '../App.css';
import Loading from '../assets/Loading.svg?react';
import { useState } from 'react';

function App() {
  const [id, setId] = useState(1);
  const { data, isPending } = useQuery({
    queryKey: ['todos', id],
    queryFn: () => getTodos(id),
  });

  return (
    <>
      <div>{isPending ? <Loading /> : JSON.stringify(data?.slice(0, 10))}</div>
      <button onClick={() => setId((prev) => prev + 1)}>Increment ID</button>
    </>
  );
}

const getTodos = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/comments?postId=${id}`,
  );
  return response.json();
};

export default App;
