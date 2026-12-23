import Input from './Input.jsx';

export default function UserInput() {
  return (
    <section id="user-input">
      <div className="input-group">
        <Input label="Initial Investment" type="number" required />
        <Input label="Annual Investment" type="number" required />
      </div>
      <div className="input-group">
        <Input label="Expected Return" type="number" required />
        <Input label="Duration" type="number" required />
      </div>
    </section>
  );
}