import './App.css';

// Every file in src/examples/ is a page:
// src/examples/01-basic-query.jsx -> localhost:5173/01-basic-query
const files = import.meta.glob('./examples/*.jsx', { eager: true });

const examples = Object.fromEntries(
  Object.entries(files).map(([path, file]) => [
    path.replace('./examples/', '').replace('.jsx', ''),
    file.default,
  ]),
);

function App() {
  const name = window.location.pathname.split('/')[1];
  const Example = examples[name];

  if (Example) return <Example />;

  return (
    <nav id="examples">
      <h2>TanStack Query examples</h2>
      <ul>
        {Object.keys(examples).map((n) => (
          <li key={n}>
            <a href={`/${n}`}>{n}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default App;
