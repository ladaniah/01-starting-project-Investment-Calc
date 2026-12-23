import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

export default function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,
  });

  function handleInputChange(identifier, value) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [identifier]: +value,
      };
    });
  }

  return (
    <>
      <Header />
      <main>
        <UserInput userInput={userInput} onChange={handleInputChange} />
        <Results input={userInput} />
      </main>
    </>
  );
}