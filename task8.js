const patients = [
  { id: "P101", name: "Sunita Sharma", age: 38, roomNumber: 204 },
  { id: "P102", name: "Ela Rao", age: 17, roomNumber: 312 },
  { id: "P103", name: "Jagdish Mehta", age: 67, roomNumber: 108 },
  { id: "P104", name: "Manoj Verma", age: 52, roomNumber: 115 }
];

const newPatient = { id: "P105", name: "Arvind Pillai", age: 84, roomNumber: 402 };
patients.push(newPatient);

console.log(`Added new patient: ${newPatient.name}. Total patients now: ${patients.length}\n`);

let oldestPatient = patients[0];

for (let i = 1; i < patients.length; i++) {
  if (patients[i].age > oldestPatient.age) {
    oldestPatient = patients[i];
  }
}

console.log("=== OLDEST PATIENT RECORD ===");
console.log(`Name: ${oldestPatient.name}`);
console.log(`Age: ${oldestPatient.age}`);
console.log(`ID: ${oldestPatient.id}`);
console.log(`Room: ${oldestPatient.roomNumber}`);
