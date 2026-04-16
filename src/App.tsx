import { useGetTodoQuery, useGetTodosQuery } from "./RTKQuery";

function App() {
  const {
    data: todos,
    error: todosError,
    isLoading: todosLoading,
  } = useGetTodosQuery("");
  // const {
  //   data: todo,
  //   error: todoError,
  //   isLoading: todoLoading,
  // } = useGetTodoQuery(1);

  return (
    <>
      <section id="center">
        {todosLoading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {todos?.map((todo, i) => (
              <li key={`${i}-${todo.title}`}>{todo.title}</li>
            ))}
          </ul>
        )}
        {todosError && <p>{JSON.stringify(todosError)}</p>}
      </section>
    </>
  );
}

export default App;
