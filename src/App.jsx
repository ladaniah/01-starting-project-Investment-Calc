import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <UserInput />
        <Results />
      </main>
    </>
  );
}