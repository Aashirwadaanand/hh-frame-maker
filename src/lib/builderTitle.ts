/**
 * Deterministically generates a builder title based on priority-based rules
 * for their selected role and tech stack.
 */
export function getBuilderTitle(role: string, stack: string[]): string {
  const normRole = role.toLowerCase().trim();
  const normStack = stack.map(s => s.toLowerCase().trim());

  // Rule 1: Role-Based Priority
  if (normRole === "founder") {
    return "THE ZERO-TO-ONE BUILDER";
  }
  if (normRole === "designer") {
    return "THE PIXEL ARCHITECT";
  }
  if (normRole === "product") {
    return "THE PRODUCT SHAPER";
  }

  // Rule 2: Stack Keyword Priority
  // Check for System-level stacks
  const systemKeywords = ["rust", "go", "c++", "cpp", "solidity", "assembly", "zig", "c", "haskell"];
  if (normStack.some(s => systemKeywords.includes(s))) {
    return "THE SYSTEM BREAKER";
  }

  // Check for AI/ML-level stacks
  const aiKeywords = ["python", "pytorch", "llm", "tensorflow", "ai", "ml", "openai", "anthropic", "langchain", "agents"];
  if (normStack.some(s => aiKeywords.includes(s))) {
    return "THE MODEL TINKERER";
  }

  // Check for Web/Shipper-level stacks
  const webKeywords = ["react", "node", "typescript", "next.js", "nextjs", "svelte", "vue", "javascript", "css", "tailwind", "html", "web3"];
  if (normStack.some(s => webKeywords.includes(s))) {
    return "THE SHIPPER";
  }

  // Rule 3: Fallback Title
  return "THE UNSTOPPABLE BUILDER";
}
