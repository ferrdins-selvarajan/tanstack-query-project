import { useQuery } from '@tanstack/react-query';
import '../App.css';
import Loading from '../assets/Loading.svg?react';
import { useState } from 'react';
import createTodoQueryOptions from '../queryOptions/createTodoQueryOptions';

function App() {
  const [on, setOn] = useState(true);
  const { data, isPending } = useQuery(createTodoQueryOptions(on));

  return (
    <>
      <div>{isPending ? <Loading /> : JSON.stringify(data?.slice(0, 10))}</div>
    </>
  );
}

export default App;
