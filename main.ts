// Cat's Out-of-Office — an auto-reply with priorities.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAT_OUT_OF_OFFICE =
  "I am currently out of office chasing a red dot that owes me money; for urgent matters, please shake the treat bag and I will consider returning.";

function guardReply(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`cat out-of-office reply must be 1-280 chars, got ${text.length}`);
  }
}

guardReply(CAT_OUT_OF_OFFICE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), CAT_OUT_OF_OFFICE + "\n", "utf8");
// Escalation path: shake the treat bag; the red dot can wait.
console.log(`cat out-of-office reply filed (${CAT_OUT_OF_OFFICE.length} chars)`);
console.log(CAT_OUT_OF_OFFICE);
