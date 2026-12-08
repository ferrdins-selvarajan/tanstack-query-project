import { queryOptions } from '@tanstack/react-query';

export default function createTodoQueryOptions(on) {
  return queryOptions({
    queryKey: ['todos'],
    queryFn: getTodos,
    enabled: on,
  });
}

const getTodos = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/comments?postId=${1}`,
  );
  return response.json();
};
