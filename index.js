class Vehicle {
   constructor(dimensions, brand, model, manufactureDate) {
      this.dimensions = dimensions;
      this.brand = brand;
      this.model = model;
      this.manufactureDate = new Date(manufactureDate);
   }

   get age() {
      const currentYear = new Date().getFullYear();
      return currentYear - this.manufactureDate.getFullYear();
   }

   getFullInfo() {
      return `Бренд: ${this.brand}, Модель: ${this.model}, Вік: ${this.age} років`;
   }
}

class PassengerTransport extends Vehicle {
   constructor(dimensions, brand, model, manufactureDate, passengerLimit, passengerCount = 0) {
      super(dimensions, brand, model, manufactureDate);
      this.passengerLimit = passengerLimit;
      this.passengerCount = passengerCount;
   }

   addPassenger() {
      if (this.passengerCount < this.passengerLimit) {
         this.passengerCount++;
         return true;
      }
      return false;
   }

   getFullInfo() {
      return `${super.getFullInfo()}, Макс. пасажирів: ${this.passengerLimit}`;
   }
}

class Transport extends Vehicle {
   constructor(dimensions, brand, model, manufactureDate, maxLoadKg) {
      super(dimensions, brand, model, manufactureDate);
      this.maxLoadKg = maxLoadKg;
   }

   getFullInfo() {
      return `${super.getFullInfo()}, Макс. шв. ${this.maxLoadKg} km`;
   }
}

const bus = new PassengerTransport(
   { length: 10, width: 2.5, height: 3.2 },
   'Mercedes',
   'Sprinter',
   '2018-04-01',
   20,
   5
);

console.log(bus.getFullInfo());
console.log(bus.addPassenger());
console.log(bus.passengerCount);

const car = new Transport(
   { length: 12, width: 2.6, height: 3.8 },
   'BMW',
   '520',
   '2015-06-15',
   `250`
);

console.log(car.getFullInfo());
