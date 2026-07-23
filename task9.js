const patients = [
  { id: "P101", name: "Sunita Sharma", age: 38, roomNumber: 204 },
  { id: "P102", name: "Ela Rao", age: 17, roomNumber: 312 },
  { id: "P103", name: "Jagdish Mehta", age: 67, roomNumber: 108 },
  { id: "P104", name: "Manoj Verma", age: 52, roomNumber: 115 },
  { id: "P105", name: "Arvind Pillai", age: 84, roomNumber: 402 }
];

const removedPatient = patients.pop();
console.log(`[REMOVED]: ${removedPatient.name} (ID: ${removedPatient.id}) was removed from the list.`);
console.log(`Remaining patient count: ${patients.length}\n`);

patients.sort((a, b) => a.age - b.age);

console.log("=== PATIENTS SORTED BY AGE (ASCENDING) ===");
patients.forEach(patient => {
  console.log(`Age: ${patient.age} | Name: ${patient.name} | Room: ${patient.roomNumber}`);
});
