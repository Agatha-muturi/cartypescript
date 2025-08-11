interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

//class implements
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

//create and use
const myCar = new Car("Toyota", "Supra", 2022);

function App () {
  return (
    <div style={{ padding: '20px' }}>
      <h1>My Car</h1>
      <p><strong>Make:</strong> {myCar.make} </p>
      <p><strong>Model:</strong> {myCar.model} </p>
      <p><strong>Year:</strong> {myCar.year} </p>
      
    </div>
  );
}

export default App;