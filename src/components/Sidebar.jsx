export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>How to register</h2>
      <ol>
        <li>Enter your name, age, and address.</li>
        <li>Age must be a number, and it must be 18 or older.</li>
        <li>Check IsEmployed? to open the job list.</li>
        <li>Type a CustomJob and click AddJob to add it.</li>
        <li>Click Submit once every field is valid.</li>
      </ol>
    </aside>
  );
}