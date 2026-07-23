const patients = [
  { id: "P101", name: "Sunita Sharma", age: 38, roomNumber: 204 },
  { id: "P102", name: "Ela Rao", age: 17, roomNumber: 312 },
  { id: "P103", name: "Jagdish Mehta", age: 67, roomNumber: 108 },
  { id: "P104", name: "Manoj Verma", age: 102, roomNumber: 115 },
  { id: "P105", name: "Divya Patel", age: 45, roomNumber: 210 }
];

console.log("=== PROCESSING ADULT PATIENTS ===");

for (const patient of patients) {
  if (patient.age < 18) {
    console.log(`\n[SKIP] ${patient.name} (Age ${patient.age}) - Pediatric patient, skipping adult log.`);
    continue;
  }

  if (patient.age > 100) {
    console.log(`\n[STOP] Flagged patient record found: ${patient.name} (Age ${patient.age}). Halting loop for review.`);
    break;
  }

  console.log(`\nProcessing: ${patient.name} | Age: ${patient.age} | Room: ${patient.roomNumber}`);
}
