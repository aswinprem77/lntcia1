const patients = [
  { id: "P101", name: "Sunita Sharma", age: 38, roomNumber: 204, isAdmitted: true },
  { id: "P102", name: "Jagdish Mehta", age: 67, roomNumber: 108, isAdmitted: true },
  { id: "P103", name: "Ela Rao", age: 24, roomNumber: 312, isAdmitted: false },
  { id: "P104", name: "Manoj Verma", age: 52, roomNumber: 115, isAdmitted: true }
];

console.log("=== PATIENT DIRECTORY ===\n");

for (const patient of patients) {
  const status = patient.isAdmitted ? "Admitted" : "Discharged";

  console.log(`ID: ${patient.id}`);
  console.log(`Name: ${patient.name}`);
  console.log(`Age: ${patient.age}`);
  console.log(`Room: ${patient.roomNumber}`);
  console.log(`Status: ${status}`);
  console.log("-".repeat(30));
}
