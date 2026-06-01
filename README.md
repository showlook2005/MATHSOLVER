# ⚡ MathSolve — Code Olympics 2026

> **143 lines of pure Python. Zero dependencies. Sub-millisecond response. All four hackathon constraints satisfied.**

**GitHub:** https://github.com/showlook2005/MATHSOLVER  
**Live Demo:** Open `code/index.html` in any browser  
**Built for:** Code Olympics 2026 · Hackathon Raptors  

---

## 🚀 Run in One Command

```bash
# 1. Clone the repo
git clone https://github.com/showlook2005/MATHSOLVER.git
cd MATHSOLVER

# 2. Run the Python CLI (NO install needed)
python3 code/Solver.py
```

> **That's it.** Python 3.6+ only. No `pip install`. No virtual environment. No setup at all.

---

## 🌐 Live Frontend Demo

```bash
# Open the web demo (no server needed)
open code/index.html          # macOS
start code/index.html         # Windows
xdg-open code/index.html      # Linux

# Or run with hot-reload dev server
npm run dev                   # → http://localhost:3000
```

---

## 🏆 Challenge Constraints

| Dimension | Constraint | Our Result |
|-----------|-----------|------------|
| **D1** Fast-Response Builder | Respond in < 2 seconds | ~0.3ms average ✓ |
| **D2** Compact Coder | Max 150 lines of code | 143 / 150 lines ✓ |
| **D3** Number Crunching | Math, statistics, algorithms, solvers | 4 modules ✓ |
| **D4** Language | Python (stdlib only) | Zero pip installs ✓ |

---

## 📁 Project Structure

```
MATHSOLVER/
├── code/
│   ├── Solver.py        ← Python CLI — the judged submission (143 lines)
│   ├── index.html       ← Web frontend demo (open in any browser)
│   ├── style.css        ← Aurora glassmorphism design
│   ├── app.js           ← All 4 math engines running client-side
│   └── instruction.mrd  ← Submission documentation
├── package.json         ← npm dev server (optional)
├── .gitignore
└── README.md
```

---

## 🧮 Features

### 1. 📊 Statistics — Option `1`
Enter numbers → get 12 metrics instantly

```
Select → 1
Enter numbers: 23 45 67 89

━━ Descriptive Statistics (4 values) ━━
  Count         4
  Sum           224
  Mean          56
  Median        56
  Std Dev       28.4019
  Variance      806.667
  Min           23
  Max           89
  Range         66
  Q1            34
  Q3            78
  IQR           44

  ⏱  Response: 0.0842ms ✓ FAST
```

---

### 2. 🔢 Prime Numbers — Option `2`

**Bulk prime check** (enter multiple numbers):
```
Select → 2
Integers to check: 79 29 49 25 64 7 5

━━ Bulk Prime Check (7 numbers) ━━
  79            ✓ PRIME
  29            ✓ PRIME
  49            ✗ COMPOSITE   ÷ [7]
  25            ✗ COMPOSITE   ÷ [5]
  64            ✗ COMPOSITE   ÷ [2, 4, 8, 16, 32]
  7             ✓ PRIME
  5             ✓ PRIME

  4 prime(s)  3 composite(s) out of 7
  ⏱  Response: 0.2731ms ✓ FAST
```

**Sieve of Eratosthenes** (type `sieve lo hi`):
```
Select → 2
Integers to check: sieve 1 50

━━ Primes [1..50] ━━
  Count: 15
  List:  2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
  ⏱  Response: 0.1203ms ✓ FAST
```

---

### 3. 📐 Quadratic Solver — Option `3`

```
Select → 3
Enter a b c: 1 -5 6

━━ 1.0x² + -5.0x + 6.0 = 0 ━━
  Discriminant:   1
  Two real roots: x₁ = 3.0   x₂ = 2.0
  ⏱  Response: 0.0634ms ✓ FAST
```

Also handles complex roots:
```
Enter a b c: 1 2 5
  Complex roots: -1.0 ± 2.0i
```

---

### 4. 🧮 Number Theory — Option `4`

```
Select → 4
Enter integers: 48 64 120

━━ Number Theory [48, 64, 120] ━━
  GCD: 8     LCM: 960
  48  = 2^4 × 3
  64  = 2^6
  120 = 2^3 × 3 × 5
  ⏱  Response: 0.0921ms ✓ FAST
```

---

## 🔬 Architecture

### Why stdlib-only?
D4 constraint — and zero cold-start. Works on any Python 3.6+ install globally.

### How D1 is proven
Every operation clocks itself using `time.perf_counter()`. The timer starts **after** user input is collected and stops **after** computation — measuring only CPU work. The result prints in green if under 2000ms:
```
⏱  Response: 0.0842ms ✓ FAST
```

### How 143 lines were achieved
- Combined imports: `import math, statistics, time, sys, os`
- List comprehensions replacing for-loops
- One-liner error guards: `if not nums: print("✗"); return`
- Shared `show_timer()` helper

---

## ✅ Verify Everything Works

```bash
# Check line count (must be ≤ 150)
wc -l code/Solver.py

# Check syntax (zero warnings bonus challenge)
python3 -m py_compile code/Solver.py && echo "✓ Syntax OK"

# Run the CLI
python3 code/Solver.py
```

---

## 🏅 Bonus Challenges

| Challenge | Verification |
|-----------|-------------|
| Zero Warnings (+3 pts) | `python3 -m py_compile code/Solver.py` → clean |
| Cross-Constraint Combo (+5 pts) | D1+D2 forced dual-mode `do_primes()` design |

---

## 👥 Team

**Hackathon Raptors** — Code Olympics 2026

---

*Zero dependencies. One file. All constraints satisfied.*
