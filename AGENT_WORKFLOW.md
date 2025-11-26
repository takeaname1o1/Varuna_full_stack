# AI Agent Workflow Log

## Agents Used
- **ChatGPT (GPT-5)** — primary reasoning, architecture planning, and refactoring.
- **GitHub Copilot** — inline completions for boilerplate (imports, basic functions).
- **Cursor IDE Agent** — quick syntax corrections and repetitive generation (optional assist).

---

## Detailed Task Log

### Task 1: Backend Hexagonal Architecture Setup
**Prompt:** “Set up a clean FuelEU Maritime backend using Node.js, TypeScript, Express, Prisma, and PostgreSQL following strict hexagonal architecture.”
**Agent:** ChatGPT (GPT-5)
**Output:** Project structure with `/core`, `/adapters`, `/ports`, and `/infrastructure`.
**Manual Modifications:** Adjusted file paths for compatibility with `tsconfig-paths`.  
**Time Saved:** ~2 hours (manual scaffolding avoided).

---

### Task 2: Prisma Schema Design and Seeding
**Prompt:** “Create Prisma schema for routes, ship_compliance, bank_entries, pools, and pool_members, with sample data from the spec.”
**Agent:** ChatGPT
**Output:** Complete `schema.prisma` and `prisma/seed.ts`.
**Manual Modifications:** Fixed type mismatches (`Float` vs `Decimal`), added seeding transactions.  
**Validation:** Verified using Prisma Studio (`npx prisma studio`).  
**Time Saved:** ~1.5 hours.

---

### Task 3: Use-Case Layer Implementation
**Prompt:** “Implement CalculateCBUseCase, CompareRoutesUseCase, BankSurplusUseCase, ApplyBankedUseCase, and CreatePoolUseCase according to the spec.”
**Agent:** ChatGPT
**Output:** Generated domain-pure logic with constants for `TARGET_2025` and `ENERGY_CONVERSION`.
**Manual Edits:** Adjusted math precision, added compliance threshold (`89.3368`), ensured immutability.
**Testing:** Unit tested with Vitest.  
**Time Saved:** ~3 hours.

---

### Task 4: Express HTTP Controllers
**Prompt:** “Generate Express routes for /routes, /compliance, /banking, /pools using the use cases.”
**Agent:** ChatGPT
**Output:** Complete `server.ts` controller layer with modular route handlers.
**Manual Modifications:** Converted status 204 → 200 JSON responses (for frontend parsing).  
**Time Saved:** ~1 hour.

---

### Task 5: Frontend Compare Tab + Chart
**Prompt:** “Add a Recharts bar chart comparing GHG intensities from /routes/comparison in CompareTab.tsx.”
**Agent:** ChatGPT
**Output:** Complete React functional component using hooks and Recharts.
**Manual Modifications:** Improved responsiveness and data mapping.  
**Time Saved:** ~1.5 hours.

---

### Task 6: Validation Layer Integration
**Prompt:** “Integrate Zod validation for /banking/apply and handle ZodError cleanly.”
**Agent:** ChatGPT
**Output:** Zod schema definitions and error normalization.
**Manual Modifications:** Fixed `err.issues` type to `err.errors` mismatch.  
**Time Saved:** ~45 minutes.

---

### Task 7: Domain Unit Testing
**Prompt:** “Add domain test for calculateCB and ensure results for zero fuel consumption are handled.”
**Agent:** ChatGPT
**Output:** `calculateCB.spec.ts` with three tests.
**Manual Modifications:** Changed `.toBe(0)` → `.toBeCloseTo(0)` to handle floating-point `-0` case.
**Validation:** All 10 tests passed (`npm run test`).  
**Time Saved:** ~1 hour.

---

## Validation Process
- Verified correctness using **Vitest** for domain and integration layers.
- Tested all endpoints with **Supertest**.
- Manual API sanity check via Postman for `/routes` and `/routes/:id/baseline`.
- Checked DB state in **Prisma Studio** after baseline switches and seeding.

---

## Failures & Hallucinations
- ChatGPT initially hallucinated a non-existent `unsetAllBaselines()` method; manually replaced with Prisma transaction.
- Early `ZodError` type mismatch (`errors` vs `issues`) required manual fix.
- Minor mis-scoping of import paths (`@core/ports/RouteRepository`) corrected.

---

## Best Practices Discovered
- Keep domain entities pure and framework-agnostic.
- Use Zod for runtime safety in controllers.
- Keep tests deterministic (no async DB logic inside domain tests).
- Always return JSON, even for empty responses (prevents frontend parse errors).
