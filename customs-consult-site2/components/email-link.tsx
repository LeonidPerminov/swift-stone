const XOR_KEY = 85;

const userCodes = [54, 32, 38, 33, 58, 56, 38, 54, 58, 59, 38, 32, 57, 33];
const domainCodes = [54, 32, 38, 33, 58, 56, 38, 49, 48, 38, 62];
const tldCodes = [39, 32];

function buildEmail(): string {
  return `${String.fromCharCode(...userCodes.map((c) => c ^ XOR_KEY))}@${String.fromCharCode(...domainCodes.map((c) => c ^ XOR_KEY))}.${String.fromCharCode(...tldCodes.map((c) => c ^ XOR_KEY))}`;
}

export function EmailLink({ className }: { className?: string }) {
  return <span className={className}>{buildEmail()}</span>;
}

export function EmailText({ className }: { className?: string }) {
  return <span className={className}>{buildEmail()}</span>;
}
