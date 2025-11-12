function generateBadge(name, role) {
  return `Name: ${name}, Role: ${role}`;
}

// Example:
console.log(generateBadge("Alice", "Speaker"));
// Output: "Name: Alice, Role: Speaker"

function calculateCost(attendees, costPerAttendee) {
  let total = attendees * costPerAttendee;
  
  if (attendees > 100) {
    total *= 0.9; // apply 10% discount
  }
  
  return total;
}

// Example:
console.log(calculateCost(120, 25)); // 2700

function validateEmail(email) {
  return email.includes("@") && email.includes(".");
}

// Example:
console.log(validateEmail("user@email.com")); // true
console.log(validateEmail("invalidEmail"));   // false

// Test cases
console.log(generateBadge("Briana", "Attendee"));
console.log(calculateCost(80, 30));
console.log(validateEmail("launchcode@org"));