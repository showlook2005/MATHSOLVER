import math, statistics, time, sys, os  # stdlib only — zero pip installs

C = {"r":"\033[91m","g":"\033[92m","y":"\033[93m","b":"\033[94m","m":"\033[95m",
     "c":"\033[96m","w":"\033[97m","d":"\033[2m","x":"\033[0m","B":"\033[1m"}

def clr(): os.system("cls" if os.name == "nt" else "clear")
def banner():
    print(f"\n{C['c']}{C['B']}╔══════════════════════════════════════════╗")
    print(f"║    ⚡ MathSolve — Number Cruncher 2026     ║")
    print(f"╚══════════════════════════════════════════╝{C['x']}")
    print(f"  {C['d']}D1:Fast·D2:150Lines·D3:NumberCrunching·D4:Python{C['x']}\n")

def parse_nums(raw):
    try: return [float(x) for x in raw.replace(",", " ").split() if x.strip()]
    except: return None

def show_timer(ms):
    col = C['g'] if ms < 2000 else C['r']
    print(f"\n  {col}⏱  Response: {ms:.4f}ms {'✓ FAST' if ms < 2000 else '✗ TOO SLOW'}{C['x']}\n")

# ── STATISTICS ────────────────────────────────────────────────
def do_stats():
    raw = input(f"  {C['y']}Enter numbers (space or comma-separated): {C['x']}")
    t0 = time.perf_counter()                         # ← timer starts AFTER typing
    nums = parse_nums(raw)
    if not nums or len(nums) < 2:
        print(f"  {C['r']}✗ Need at least 2 numbers{C['x']}"); return
    srt, n = sorted(nums), len(nums)
    q1 = statistics.median(srt[:n // 2])
    q3 = statistics.median(srt[(n + 1) // 2:])
    rows = [("Count", n), ("Sum", f"{sum(nums):.6g}"), ("Mean", f"{statistics.mean(nums):.6g}"),
            ("Median", f"{statistics.median(nums):.6g}"), ("Std Dev", f"{statistics.stdev(nums):.6g}"),
            ("Variance", f"{statistics.variance(nums):.6g}"), ("Min", f"{min(nums):.6g}"),
            ("Max", f"{max(nums):.6g}"), ("Range", f"{max(nums)-min(nums):.6g}"),
            ("Q1", f"{q1:.6g}"), ("Q3", f"{q3:.6g}"), ("IQR", f"{q3-q1:.6g}")]
    print(f"\n  {C['c']}{C['B']}━━ Descriptive Statistics ({n} values) ━━{C['x']}")
    for k, v in rows: print(f"    {C['y']}{k:<12}{C['x']}{C['w']}{v}{C['x']}")
    show_timer((time.perf_counter() - t0) * 1000)

# ── PRIME TOOLS ───────────────────────────────────────────────
def is_prime(n):
    if n < 2: return False
    if n < 4: return True
    if n % 2 == 0 or n % 3 == 0: return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0: return False
        i += 6
    return True

def do_primes():
    raw = input(f"  {C['y']}Integers to check (space-sep) or 'sieve lo hi': {C['x']}").strip()
    t0 = time.perf_counter()                         # ← timer starts AFTER typing
    parts = raw.split()
    if not parts: print(f"  {C['r']}✗ Enter at least one number{C['x']}"); return
    if parts[0].lower() == 'sieve':
        try: lo, hi = int(parts[1]), int(parts[2])
        except: print(f"  {C['r']}✗ Usage: sieve <lo> <hi>{C['x']}"); return
        if hi - lo > 10000: print(f"  {C['r']}✗ Max range 10,000{C['x']}"); return
        sv = [True] * (hi + 1); sv[0] = sv[1] = False
        for i in range(2, int(hi ** 0.5) + 1):
            if sv[i]:
                for j in range(i * i, hi + 1, i): sv[j] = False
        primes = [i for i in range(max(lo, 2), hi + 1) if sv[i]]
        print(f"\n  {C['c']}{C['B']}━━ Primes [{lo}..{hi}] ━━{C['x']}")
        print(f"    {C['y']}Count:{C['x']} {C['w']}{len(primes)}{C['x']}")
        print(f"    {C['y']}List:{C['x']}  {C['d']}{' '.join(str(p) for p in primes[:25])}{'...' if len(primes) > 25 else ''}{C['x']}")
    else:
        try: nums = [int(p) for p in parts]
        except: print(f"  {C['r']}✗ Enter whole integers only{C['x']}"); return
        print(f"\n  {C['c']}{C['B']}━━ Bulk Prime Check ({len(nums)} numbers) ━━{C['x']}")
        p_count = sum(1 for n in nums if is_prime(n))
        for n in nums:
            ok = is_prime(n)
            sym = f"{C['g']}✓ PRIME    {C['x']}" if ok else f"{C['r']}✗ COMPOSITE{C['x']}"
            divs = '' if ok or n < 2 else f" {C['d']}÷ {[i for i in range(2,min(n,60)+1) if n%i==0][:6]}{C['x']}"
            print(f"    {C['y']}{n:<14}{C['x']}{sym}{divs}")
        print(f"\n  {C['g']}{p_count} prime(s){C['x']}  {C['r']}{len(nums)-p_count} composite(s){C['x']} out of {len(nums)}")
    show_timer((time.perf_counter() - t0) * 1000)

# ── QUADRATIC SOLVER ──────────────────────────────────────────
def do_quadratic():
    try:
        raw = input(f"  {C['y']}Enter a b c (space-separated): {C['x']}")
        a, b, c = map(float, raw.split())
    except: print(f"  {C['r']}✗ Need exactly 3 numbers{C['x']}"); return
    t0 = time.perf_counter()                         # ← timer starts AFTER typing
    if a == 0: print(f"  {C['r']}✗ a=0 makes this linear{C['x']}"); return
    disc = b * b - 4 * a * c
    print(f"\n  {C['c']}{C['B']}━━ {a}x² + {b}x + {c} = 0 ━━{C['x']}")
    print(f"    {C['y']}Discriminant:{C['x']} {disc:.6g}")
    if disc > 0:
        r1, r2 = (-b + math.sqrt(disc)) / (2*a), (-b - math.sqrt(disc)) / (2*a)
        print(f"    {C['g']}Two real roots:{C['x']} x₁ = {r1:.8g}   x₂ = {r2:.8g}")
    elif disc == 0:
        print(f"    {C['y']}One repeated root:{C['x']} x = {-b/(2*a):.8g}")
    else:
        re, im = -b / (2*a), math.sqrt(-disc) / (2*a)
        print(f"    {C['m']}Complex roots:{C['x']} {re:.6g} ± {im:.6g}i")
    show_timer((time.perf_counter() - t0) * 1000)

# ── NUMBER THEORY ─────────────────────────────────────────────
def gcd(a, b):
    while b: a, b = b, a % b
    return a

def do_number_theory():
    raw = input(f"  {C['y']}Enter 2+ positive integers (space-separated): {C['x']}")
    t0 = time.perf_counter()                         # ← timer starts AFTER typing
    nums = parse_nums(raw)
    if not nums or len(nums) < 2: print(f"  {C['r']}✗ Need at least 2 integers{C['x']}"); return
    for n in nums:
        if n != int(n) or n <= 0: print(f"  {C['r']}✗ {n} is not a positive integer{C['x']}"); return
    ints = [int(n) for n in nums]
    g = ints[0]
    for n in ints[1:]: g = gcd(g, n)
    lcm = ints[0]
    for n in ints[1:]: lcm = lcm * n // gcd(lcm, n)
    print(f"\n  {C['c']}{C['B']}━━ Number Theory {ints} ━━{C['x']}")
    print(f"    {C['y']}GCD:{C['x']} {C['w']}{g}{C['x']}    {C['y']}LCM:{C['x']} {C['w']}{lcm}{C['x']}")
    for n in ints[:6]:
        d, f2, factors = 2, n, {}
        while d * d <= f2:
            while f2 % d == 0: factors[d] = factors.get(d, 0) + 1; f2 //= d
            d += 1
        if f2 > 1: factors[f2] = factors.get(f2, 0) + 1
        expr = " × ".join(f"{p}^{e}" if e > 1 else str(p) for p, e in sorted(factors.items()))
        print(f"    {C['d']}{n} = {expr or str(n)}{C['x']}")
    show_timer((time.perf_counter() - t0) * 1000)

# ── MAIN MENU ─────────────────────────────────────────────────
def menu():
    for n, lbl in [("1","Statistics & Descriptive Analysis"),("2","Prime Numbers & Sieve"),
                   ("3","Quadratic Equation Solver"),("4","GCD · LCM · Factorization"),("0","Exit")]:
        color = C['r'] if n == '0' else C['c']
        print(f"  {color}[{n}]{C['x']} {lbl}")
    return input(f"\n  {C['y']}Select → {C['x']}").strip()

def run():
    clr(); banner()
    while True:
        choice = menu()
        if   choice == '1': do_stats()
        elif choice == '2': do_primes()
        elif choice == '3': do_quadratic()
        elif choice == '4': do_number_theory()
        elif choice == '0': print(f"\n  {C['c']}GG! 🏆 MathSolve out.{C['x']}\n"); sys.exit(0)
        else: print(f"  {C['r']}✗ Invalid — enter 0-4{C['x']}\n")
        if choice in ('1','2','3','4'): input(f"  {C['d']}[Enter to continue]{C['x']}")
        clr(); banner()

if __name__ == '__main__':
    try: run()
    except KeyboardInterrupt: print(f"\n  {C['c']}Ctrl+C — exiting cleanly.{C['x']}\n")
