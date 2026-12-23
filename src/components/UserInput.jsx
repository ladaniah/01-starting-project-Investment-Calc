import Input from './Input.jsx';

export default function UserInput({ userInput, onChange }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <Input
          label="Initial Investment"
          type="number"
          required
          value={userInput.initialInvestment}
          onChange={(event) => onChange('initialInvestment', event.target.value)}
        />
        <Input
          label="Annual Investment"
          type="number"
          required
          value={userInput.annualInvestment}
          onChange={(event) => onChange('annualInvestment', event.target.value)}
        />
      </div>
      <div className="input-group">
        <Input
          label="Expected Return"
          type="number"
          required
          value={userInput.expectedReturn}
          onChange={(event) => onChange('expectedReturn', event.target.value)}
        />
        <Input
          label="Duration"
          type="number"
          required
          value={userInput.duration}
          onChange={(event) => onChange('duration', event.target.value)}
        />
      </div>
    </section>
  );
}