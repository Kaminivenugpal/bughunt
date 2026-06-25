import type { Challenge } from '@/types';

/**
 * Seed challenge bank.
 *
 * Each challenge mirrors the original Stitch design's TokenValidator case
 * (an inverted comparison operator) plus several additional, genuinely
 * distinct vulnerability classes, so the Training page has real variety:
 * an inverted expiry check, a path traversal flaw, a removed null guard,
 * an off-by-one bound, and a swapped crypto comparison.
 */
export const challenges: Challenge[] = [
  {
    id: 'token-validator',
    title: 'Session Expiry Check',
    filePath: 'src/main/java/com/bughunt/auth/TokenValidator.java',
    language: 'java',
    complexity: 12,
    category: 'LOGIC',
    difficulty: 'HIGH',
    mutationOperator: 'boundary-flip',
    bugLineNumber: 13,
    promptHint: 'Select the line containing the mutation…',
    neuralHint:
      "Consider the logical comparison on line 13. Is the expiration check validating if the token is still active, or has it been inverted?",
    originalSnippet: 'if (currentTime < getExpiration(token)) {',
    mutatedSnippet: 'if (currentTime > getExpiration(token)) {',
    severity: 'Critical Vulnerability',
    explanation:
      'The mutation flipped the comparison from "less than" to "greater than." In production, this rejects every valid token and accepts only expired ones — attackers can replay old session tokens indefinitely, which is a broken access control bug.',
    basePoints: 420,
    lines: [
      { number: 1, content: 'package com.bughunt.auth;', indent: 0, selectable: false },
      { number: 2, content: '', indent: 0, selectable: false },
      { number: 3, content: 'public class TokenValidator {', indent: 0, selectable: false },
      { number: 4, content: '', indent: 1, selectable: false },
      { number: 5, content: 'public boolean isValid(String token) {', indent: 1, selectable: false },
      { number: 6, content: '// Verify presence and basic structure', indent: 2, selectable: false, isComment: true },
      { number: 7, content: 'if (token == null || token.isEmpty()) {', indent: 2, selectable: true },
      { number: 8, content: 'return false;', indent: 3, selectable: false },
      { number: 9, content: '}', indent: 2, selectable: false },
      { number: 10, content: '', indent: 2, selectable: false },
      { number: 11, content: '// Validate expiration and logic', indent: 2, selectable: false, isComment: true },
      { number: 12, content: 'long currentTime = System.currentTimeMillis();', indent: 2, selectable: false },
      { number: 13, content: 'if (currentTime > getExpiration(token)) {', indent: 2, selectable: true },
      { number: 14, content: 'return true;', indent: 3, selectable: false },
      { number: 15, content: '}', indent: 2, selectable: false },
      { number: 16, content: '', indent: 2, selectable: false },
      { number: 17, content: 'return true;', indent: 2, selectable: true },
      { number: 18, content: '}', indent: 1, selectable: false },
      { number: 19, content: '}', indent: 0, selectable: false },
    ],
  },
  {
    id: 'path-resolver',
    title: 'Static File Path Resolver',
    filePath: 'src/main/java/com/bughunt/io/FileResolver.java',
    language: 'java',
    complexity: 9,
    category: 'SECURITY',
    difficulty: 'CRIT',
    mutationOperator: 'null-check-removal',
    bugLineNumber: 9,
    promptHint: 'Something that used to guard this method is missing…',
    neuralHint:
      'Compare this against a known-safe resolver: is there a check confirming the resolved path actually stays inside the public root directory?',
    originalSnippet: 'if (!resolved.startsWith(publicRoot)) { throw new SecurityException("blocked"); }',
    mutatedSnippet: '// path containment check removed',
    severity: 'Critical Vulnerability',
    explanation:
      'The mutation deleted the containment check that confirms the resolved path stays inside the public root. Without it, a request like "../../etc/passwd" resolves outside the intended directory — a classic path traversal vulnerability.',
    basePoints: 510,
    lines: [
      { number: 1, content: 'package com.bughunt.io;', indent: 0, selectable: false },
      { number: 2, content: '', indent: 0, selectable: false },
      { number: 3, content: 'public class FileResolver {', indent: 0, selectable: false },
      { number: 4, content: '', indent: 1, selectable: false },
      { number: 5, content: 'private final Path publicRoot;', indent: 1, selectable: false },
      { number: 6, content: '', indent: 1, selectable: false },
      { number: 7, content: 'public Path resolve(String requestedPath) {', indent: 1, selectable: false },
      { number: 8, content: 'Path resolved = publicRoot.resolve(requestedPath).normalize();', indent: 2, selectable: true },
      { number: 9, content: 'return resolved;', indent: 2, selectable: true },
      { number: 10, content: '}', indent: 1, selectable: false },
      { number: 11, content: '}', indent: 0, selectable: false },
    ],
  },
  {
    id: 'cart-discount',
    title: 'Checkout Discount Engine',
    filePath: 'src/main/java/com/bughunt/billing/DiscountEngine.java',
    language: 'java',
    complexity: 7,
    category: 'LOGIC',
    difficulty: 'MED',
    mutationOperator: 'negation-inversion',
    bugLineNumber: 8,
    promptHint: 'One condition no longer means what it says…',
    neuralHint:
      'Read the guard clause on line 8 aloud. Does it skip the discount for eligible carts, or for ineligible ones?',
    originalSnippet: 'if (!cart.isEligibleForDiscount()) { return cart.getSubtotal(); }',
    mutatedSnippet: 'if (cart.isEligibleForDiscount()) { return cart.getSubtotal(); }',
    severity: 'Moderate Risk',
    explanation:
      'The negation was dropped from the eligibility guard. The method now returns the full price for eligible carts and silently applies a discount to everyone else — an inverted business rule that costs revenue on every order.',
    basePoints: 280,
    lines: [
      { number: 1, content: 'package com.bughunt.billing;', indent: 0, selectable: false },
      { number: 2, content: '', indent: 0, selectable: false },
      { number: 3, content: 'public class DiscountEngine {', indent: 0, selectable: false },
      { number: 4, content: '', indent: 1, selectable: false },
      { number: 5, content: 'public double applyDiscount(Cart cart) {', indent: 1, selectable: false },
      { number: 6, content: '// Skip discount logic for ineligible carts', indent: 2, selectable: false, isComment: true },
      { number: 7, content: 'double subtotal = cart.getSubtotal();', indent: 2, selectable: false },
      { number: 8, content: 'if (cart.isEligibleForDiscount()) {', indent: 2, selectable: true },
      { number: 9, content: 'return subtotal;', indent: 3, selectable: false },
      { number: 10, content: '}', indent: 2, selectable: false },
      { number: 11, content: '', indent: 2, selectable: false },
      { number: 12, content: 'return subtotal * 0.85;', indent: 2, selectable: true },
      { number: 13, content: '}', indent: 1, selectable: false },
      { number: 14, content: '}', indent: 0, selectable: false },
    ],
  },
  {
    id: 'batch-processor',
    title: 'Payment Batch Iterator',
    filePath: 'src/main/java/com/bughunt/billing/PaymentProcessor.java',
    language: 'java',
    complexity: 14,
    category: 'MEMORY',
    difficulty: 'HIGH',
    mutationOperator: 'boundary-flip',
    bugLineNumber: 10,
    promptHint: 'Count carefully — does this loop touch every record, or one too many?',
    neuralHint:
      'Compare the loop bound against the array length. Off-by-one mutations almost always hide in <= versus < on the terminating condition.',
    originalSnippet: 'for (int i = 0; i < batch.length; i++) {',
    mutatedSnippet: 'for (int i = 0; i <= batch.length; i++) {',
    severity: 'High Severity',
    explanation:
      'The loop bound was changed from "<" to "<=", so the loop now runs one iteration past the end of the array. That final iteration reads batch[batch.length], throwing an ArrayIndexOutOfBoundsException and failing the entire payment batch.',
    basePoints: 380,
    lines: [
      { number: 1, content: 'package com.bughunt.billing;', indent: 0, selectable: false },
      { number: 2, content: '', indent: 0, selectable: false },
      { number: 3, content: 'public class PaymentProcessor {', indent: 0, selectable: false },
      { number: 4, content: '', indent: 1, selectable: false },
      { number: 5, content: 'public void processBatch(Payment[] batch) {', indent: 1, selectable: false },
      { number: 6, content: 'int processed = 0;', indent: 2, selectable: false },
      { number: 7, content: 'int failed = 0;', indent: 2, selectable: false },
      { number: 8, content: '', indent: 2, selectable: false },
      { number: 9, content: '// Process every payment in the batch, in order', indent: 2, selectable: false, isComment: true },
      { number: 10, content: 'for (int i = 0; i <= batch.length; i++) {', indent: 2, selectable: true },
      { number: 11, content: 'Payment payment = batch[i];', indent: 3, selectable: true },
      { number: 12, content: 'if (payment.charge()) {', indent: 3, selectable: false },
      { number: 13, content: 'processed++;', indent: 4, selectable: false },
      { number: 14, content: '} else {', indent: 3, selectable: false },
      { number: 15, content: 'failed++;', indent: 4, selectable: false },
      { number: 16, content: '}', indent: 3, selectable: false },
      { number: 17, content: '}', indent: 2, selectable: false },
      { number: 18, content: '}', indent: 1, selectable: false },
      { number: 19, content: '}', indent: 0, selectable: false },
    ],
  },
  {
    id: 'secret-compare',
    title: 'API Secret Verifier',
    filePath: 'src/main/java/com/bughunt/auth/SecretVerifier.java',
    language: 'java',
    complexity: 6,
    category: 'SECURITY',
    difficulty: 'AI-EXT',
    mutationOperator: 'operator-swap',
    bugLineNumber: 11,
    promptHint: 'How this method compares two secrets matters as much as whether they match…',
    neuralHint:
      'This is a timing-safety mutation, not a correctness one. Does the comparison run in constant time regardless of where the strings first differ?',
    originalSnippet: 'return MessageDigest.isEqual(expectedBytes, providedBytes);',
    mutatedSnippet: 'return expected.equals(provided);',
    severity: 'High Severity',
    explanation:
      'The constant-time comparison was swapped for String.equals(), which short-circuits on the first mismatched byte. That timing difference leaks how many leading bytes are correct, letting an attacker recover the secret byte-by-byte via a timing attack.',
    basePoints: 600,
    lines: [
      { number: 1, content: 'package com.bughunt.auth;', indent: 0, selectable: false },
      { number: 2, content: '', indent: 0, selectable: false },
      { number: 3, content: 'public class SecretVerifier {', indent: 0, selectable: false },
      { number: 4, content: '', indent: 1, selectable: false },
      { number: 5, content: 'public boolean verify(String expected, String provided) {', indent: 1, selectable: false },
      { number: 6, content: 'if (expected == null || provided == null) {', indent: 2, selectable: false },
      { number: 7, content: 'return false;', indent: 3, selectable: false },
      { number: 8, content: '}', indent: 2, selectable: false },
      { number: 9, content: '', indent: 2, selectable: false },
      { number: 10, content: '// Constant-time comparison to prevent timing attacks', indent: 2, selectable: false, isComment: true },
      { number: 11, content: 'return expected.equals(provided);', indent: 2, selectable: true },
      { number: 12, content: '}', indent: 1, selectable: false },
      { number: 13, content: '}', indent: 0, selectable: false },
    ],
  },
];

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find((c) => c.id === id);
}

export function getRandomChallenge(excludeId?: string): Challenge {
  const pool = excludeId ? challenges.filter((c) => c.id !== excludeId) : challenges;
  return pool[Math.floor(Math.random() * pool.length)] ?? challenges[0];
}
