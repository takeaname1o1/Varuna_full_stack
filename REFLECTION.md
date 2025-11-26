# 💭 Reflection — AI-Assisted Development of the FuelEU Maritime Platform

Building this project was an exercise in combining **clean architecture discipline** with **AI-assisted engineering**.  
The goal was not just to deliver functionality, but to produce a system that is **modular, testable, and regulation-aligned** — all within tight development time.

---

## 🧠 Key Learnings

1. **Architecture before implementation:**  
   Designing around the Hexagonal (Ports & Adapters) pattern changed the way I approached backend logic.  
   The domain layer now truly stands independent — Express, Prisma, and React are just interchangeable adapters.

2. **AI as a coding accelerator, not a crutch:**  
   Tools like ChatGPT and Cursor helped with scaffolding files, generating test stubs, and optimizing Zod validation —  
   but the architectural reasoning, business logic, and domain math still required careful human supervision.

3. **Validation adds real robustness:**  
   Adding `Zod` made input handling explicit and transparent. API boundaries became clear, and testing became simpler.

4. **Tests drive correctness:**  
   Writing unit tests for CB calculations, banking, and pooling logic before wiring endpoints helped isolate issues early.

---

## ⚙️ Efficiency Gains from AI Assistance

| Task | Manual Estimate | With AI | Time Saved |
|------|-----------------|----------|------------|
| Initial project setup (Prisma, Express, Vite) | 4 hours | 1 hour | 3 hours |
| Prisma schema + seed data | 2 hours | 0.5 hour | 1.5 hours |
| Use-case boilerplate (SetBaseline, Compare, Banking) | 4 hours | 1 hour | 3 hours |
| Validation + error handling | 1.5 hours | 0.5 hour | 1 hour |
| **Total Approx. Time Saved** | **11.5 hours** | **3 hours actual** | **≈ 8.5 hours** |

AI helped accelerate repetitive work, but I still reviewed every line for correctness, consistency, and architectural compliance.

---

## ⚠️ Challenges Faced

- **Floating-point precision:**  
  The `-0 vs 0` issue in compliance balance testing was a small but important reminder that numeric equality in TypeScript isn’t trivial.

- **AI hallucinations:**  
  Some AI suggestions (like nonexistent methods `unsetAllBaselines`) showed that automated generation still needs engineering judgment.

- **Keeping frontend and backend models in sync:**  
  Enforcing shared field names (`routeId`, `ghgIntensity`, etc.) between Prisma models and frontend API responses took careful consistency checks.

---

## 🚀 Takeaways

- AI tools are **junior collaborators**, not architects.  
  They’re great for syntax, weak for domain reasoning — so guiding them precisely is key.

- **Clean Architecture pays off:**  
  The codebase remains maintainable, testable, and adaptable — future features like real API data or Docker deployment can be added without breaking core logic.

- **Testing is non-negotiable:**  
  Having domain-level Vitest cases gave me confidence before running integration tests.

---

## 🌍 Future Improvements

- Add **Swagger/OpenAPI docs** for auto-generated backend documentation.  
- Dockerize backend + Postgres for single-command setup.  
- Extend Recharts in frontend to visualize multi-year emission trends.  
- Introduce `useQuery` (React Query) for better frontend caching and revalidation.

---

### 🧭 Final Thought

This project confirmed that **AI-assisted development** is most powerful when combined with **human architectural intent**.  
The AI can generate, but only the engineer can *design*.  
Together, they enabled me to ship a production-grade, regulation-aligned full-stack system — fast, clean, and professional.

---

**Jiten Kumar Shah**  
Full-Stack Developer | B.Tech Computer Science and Engineering, NIT Silchar
