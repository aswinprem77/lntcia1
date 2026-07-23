const patientAge = 72;
const seniorAgeThreshold = 65;

if (patientAge >= seniorAgeThreshold) {
  console.log(`Patient age: ${patientAge}. Patient qualifies for Senior Care Management.`);
} else {
  console.log(`Patient age: ${patientAge}. Patient is assigned to Standard Adult Care.`);
}
