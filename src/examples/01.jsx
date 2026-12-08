import { useQuery } from '@tanstack/react-query';
import '../App.css';
import Loading from '../assets/Loading.svg?react';

function App() {
  const { data, isPending, refetch, error } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  });

  if (error) {
    alert('Something went wrong');
  }

  return (
    <>
      <div>{isPending ? <Loading /> : JSON.stringify(data?.slice(0, 10))}</div>
      <button onClick={() => refetch()}>Refetch</button>
    </>
  );
}

const getTodos = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  return response.json();
};

export default App;
