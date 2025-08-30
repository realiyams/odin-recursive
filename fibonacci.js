// Iterative version
function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  let sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

// Recursive version
function fibsRec(n) {
  console.log("This was printed recursively");

  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  // recursive step: take the previous sequence, then add new number
  const seq = fibsRec(n - 1);
  return [...seq, seq[seq.length - 1] + seq[seq.length - 2]];
}

// --- Testing ---
console.log("Iterative (8):", fibs(8));     // [0,1,1,2,3,5,8,13]
console.log("Recursive (8):", fibsRec(8));  // [0,1,1,2,3,5,8,13]

console.log("Iterative (5):", fibs(5)); 
console.log("Recursive (5):", fibsRec(5));

console.log("Iterative (1):", fibs(1)); 
console.log("Recursive (1):", fibsRec(1));
