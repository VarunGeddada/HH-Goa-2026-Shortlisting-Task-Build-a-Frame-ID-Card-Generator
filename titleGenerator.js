// Hacker House Goa 2026 - Title Generator Module

export const PRESET_TITLES = [
  "Solana Sunset Wizard 🌅",
  "Fullstack Coconut Hacker 🥥",
  "Zero-Knowledge Vibe Architect 🔐",
  "Goa CUDA & Beach Engineer 🏝️",
  "10x Smart Contract Alchemist ⚡",
  "DeFi Wave Rider 🏄‍♂️",
  "Rust & Feni Optimization Lead 🍹",
  "AI Agent Whispering Guru 🤖",
  "Cyberpunk Palm Tree Dev 🌴",
  "Web3 Shaka Protocol Designer 🤙",
  "High-Frequency Sunset Trader 🌇",
  "Memecoin Liquidity Tactician 🚀",
  "Distributed Consensus Crusader 🛡️",
  "On-Chain Vibe Orchestrator 🎶",
  "Autonomous Agent Architect 🧠",
  "Layer-2 Beachfront Engineer 🌊",
  "DAO Governance Shaman 🔮",
  "Cryptographic Sunburst Hacker ☀️",
  "Fullstack Neon Maverick ⚡",
  "Bytecode Beachcomber 🏖️"
];

export const TECH_STACKS = [
  "Solana • Rust • Anchor",
  "React • TypeScript • Tailwind",
  "Python • PyTorch • LLMs",
  "Ethereum • Solidity • Foundry",
  "Sui • Move • Web3",
  "Node.js • GraphQL • Postgres",
  "Go • Microservices • Docker",
  "C++ • CUDA • WebAssembly",
  "Zero-Knowledge • Circom • Noir",
  "Flutter • Dart • CrossPlatform"
];

export const ROLES = [
  "Core Builder",
  "VIP Hacker",
  "Protocol Dev",
  "AI Researcher",
  "Founder & CEO",
  "Product Designer",
  "Growth Hacker",
  "Keynote Speaker"
];

export function getRandomTitle() {
  const index = Math.floor(Math.random() * PRESET_TITLES.length);
  return PRESET_TITLES[index];
}

export function getRandomStack() {
  const index = Math.floor(Math.random() * TECH_STACKS.length);
  return TECH_STACKS[index];
}
