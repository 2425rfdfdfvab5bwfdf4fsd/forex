# Risk Management Rules — AI Knowledge Base

> Risk management is more important than any entry strategy.
> The best traders are the ones who manage risk perfectly — not the ones who find perfect entries.
> Your job is not to make money on every trade. Your job is to survive long enough for your edge to play out.

---

## 1. THE CORE PHILOSOPHY

### Why Risk Management Comes Before Everything Else
Professional traders are in the business of managing RISK, not chasing profits. Every decision — entry, position size, stop placement, trade management — is a risk decision first. The moment you start thinking about how much you'll make before thinking about how much you'll lose, you've already compromised your trading.

**The fundamental truth**: You cannot know which trade will win. The outcome of any single trade is random within a framework that has a probabilistic edge over a series of trades. What you CAN control is:
- How much you risk per trade
- Where your stop is (structural, not arbitrary)
- When you exit (TP or SL — pre-defined)
- How you manage the trade as it develops

### The Stay-Alive Principle
Capital is your tool. Without it, you have no trades. Without trades, your edge cannot manifest over a series. The #1 job of a new trader is to STAY ALIVE — protect the account at all costs. Profits come after consistency is established.

---

## 2. POSITION SIZING AND RISK PER TRADE

### Standard Risk Rules
- **Retail trading**: Risk 1–2% of account per trade (1% for newer traders, 2% max for experienced)
- **Prop firm / funded account**: Typically 0.5–1% per trade (depends on firm's daily drawdown limit)
- **Never exceed 2% per trade** regardless of how confident you feel
- **Scaling rule**: As your account grows, your PERCENTAGE stays the same — the dollar amount scales with it

### Prop Firm Risk Calculation (Critical Formula)
If you take multiple trades per day, you must divide your max daily loss across all expected trades:
```
Risk per trade = (Daily Max Drawdown × 50%) ÷ Number of Trades Per Day
```
**Example**: 5% daily max drawdown, 5 trades per day → 5% × 50% ÷ 5 = **0.5% per trade**
The 50% buffer ensures a losing day doesn't hit the full daily limit and trigger a violation.

### Why Position Sizing Is Everything
- A $25,000 trade that moves 384 pips in your favor before reversing = 2.62R if you risked $9,600 to make $25,000
- The SAME trade but with poor sizing where you risked $20,000 to make $25,000 = only 1.25R
- Proper sizing turns good setups into great results and protects you during drawdown

### The Consistent Risk Rule
- Keep risk EXACTLY the same on every single trade — do not increase size because a setup looks great and do not decrease size because you're scared
- If you must adjust size, scale down during periods of drawdown and scale back up only after returning to consistency
- Varying position size creates inconsistent R-multiples and prevents you from measuring your actual edge

---

## 3. THE R-MULTIPLE SYSTEM

### What Is R-Multiple?
R-multiple (R) = the ratio of your profit or loss relative to the amount you RISKED.
- If you risked $500 and made $1,500 → **3R trade**
- If you risked $500 and lost $500 → **-1R trade**
- If you risked $500 and lost $750 → **-1.5R trade** (you did NOT follow your stop loss)

### Why Think in R Instead of Dollars
- Thinking in dollars is emotional and inconsistent
- Thinking in R gives you a universal measurement regardless of account size
- A trader who makes $30,000 on a 1.2R trade is WORSE than a trader who makes $5,000 on a 5R trade
- R tells you the true quality of a trade, not the dollar amount

### R-Multiple Rules
- **+1R minimum**: If the setup does not offer at least 1:1 reward-to-risk, do not take it
- **2R minimum for standard entries**: Only enter setups where TP1 is at least 2R from entry
- **3R+ = high-quality trade**: These are the trades that grow accounts
- **A green trade with 0.3R is a BAD trade** — you made money but the process was poor (you took excessive risk relative to reward, or you cut the trade early)
- **A red trade at exactly -1R is a GOOD trade** — you followed your rules perfectly

### The Negative R Warning Signs
- **R loss = exactly -1R consistently**: You are following your stop loss correctly. This is normal.
- **R loss > -1R on losing trades (e.g., -1.5R, -2R)**: You are NOT following your stop loss. You are moving stops or holding through your invalidation. This is a major problem — fix this first before worrying about entries.
- **Consecutive losses all at -1R**: Your entries may need work but your risk management is solid. Analyse the setups, not the losses.
- **Losses at varying R (-0.8, -1.3, -2.1)**: Inconsistent stop placement or stop-moving behavior. Dangerous.

### Tracking and Journalling R-Multiples
Every trade should be journalled with:
1. Setup type and confluence factors
2. Entry price, SL price, TP price
3. Actual exit price
4. R-multiple achieved (not just P&L in dollars)
5. Notes: did you follow the plan?

After 20+ trades, review your average R per trade. If your win rate is 40% but your average win is 3R and average loss is 1R, you are profitable. The math: (0.4 × 3) - (0.6 × 1) = 1.2R average per trade = profitable.

---

## 4. STOP LOSS PLACEMENT

### The Only Valid Stop Loss Rule
**Your stop loss must be placed at the level where your trade IDEA IS WRONG — the structural invalidation point.**

A stop is NOT:
- A random round dollar amount ("I'll stop out at -$50")
- Placed at an arbitrary pip distance ("I always use 30 pip stops")
- Placed wherever the position size calculator makes it convenient

A stop IS:
- Below the swing low you're trading from (for longs), with 3–5 pip buffer below the wick
- Above the swing high you're trading from (for shorts), with 3–5 pip buffer above the wick
- Beyond the demand zone or supply zone (if price closes beyond the zone, the setup is invalidated)
- Beyond the order block you entered from

### Stop Loss Formula
```
For BUY trades:
SL = Swing Low - Buffer (3-5 pips or nearest structure below)

For SELL trades:
SL = Swing High + Buffer (3-5 pips or nearest structure above)
```

### Why Structural Stops Are Non-Negotiable
- If your stop is too tight (inside the zone), normal market noise will stop you out before your idea plays
- If your stop is too wide (too far away), you reduce position size to maintain 1% risk, resulting in lower rewards
- The sweet spot: stop at the exact structural level where the setup is invalidated — no tighter, no wider

### Stop Loss Anti-Rules (Never Do These)
1. Never MOVE your stop loss to a WORSE position (wider) — this is the #1 account-destroying behavior
2. Never remove a stop loss because "the trade looks like it'll come back"
3. Never put a mental stop loss instead of a hard stop — emotions WILL cause you to hold longer than planned
4. Never place your stop exactly at a swing low/high — always add a buffer (price wicks through these levels frequently)

---

## 5. TAKE PROFIT STRATEGY

### Multiple Take Profit Levels (TP1, TP2, TP3)

#### TP1 — Partial Exit (Security Lock)
- **Target**: 1:1 to 1:2 risk-reward from entry
- **Purpose**: Lock in profit, create a risk-free trade
- **Action**: Close 30–50% of position at TP1
- **After TP1 hit**: Move stop loss to BREAKEVEN (entry price) on the remaining position — this trade is now risk-free

#### TP2 — Main Target (Standard Exit)
- **Target**: 1:2 to 1:3 risk-reward from entry
- **Purpose**: Where the next key structural level or liquidity pool sits
- **Action**: Close another 30–40% of position at TP2
- **Placement rule**: Set TP2 just BEFORE the next swing high (for buys) or swing low (for sells) — price may react at that level, so don't set it ON the level

#### TP3 — Extended Target (Let It Run)
- **Target**: 1:4 to 1:6+ risk-reward from entry
- **Purpose**: For the remaining position, let it run to the next major structural target
- **Management**: Trail the stop as price makes new highs/lows in your favor
- **Mindset**: This portion of the trade only exists because TP1 and TP2 have already secured profits — you are playing with secured profit, not risking original capital

### Why Scaling Out Works (The Psychological Mechanism)
Scaling out serves two purposes:
1. **Mathematical**: It guarantees you capture profit even if price doesn't reach the full target
2. **Psychological**: Taking partial profits creates the belief "I am a consistent winner." When this belief gets integrated into your identity, execution becomes effortless — you stop fighting your trades. Mark Douglas emphasized this specifically: scale out to create the psychological experience of winning consistently, even within a losing trade environment.

### Take Profit Placement Rules
- NEVER place TP exactly AT a swing high (for buys) or swing low (for sells) — price reacts AT those levels, meaning your order may not fill
- Place TP1 just BEFORE the nearest key level — give it a 3–5 pip buffer on the near side
- Place TP2 and TP3 at logical structural targets where liquidity pools exist
- Liquidity pools (equal highs, equal lows, previous session highs/lows) = high-probability TP levels

---

## 6. RISK-REWARD (R:R) RULES

### Minimum R:R Requirements by Entry Quality

| Confluence Score | Minimum R:R | Position Size |
|-----------------|-------------|--------------|
| HIGH (6+ factors) | 1:2 or better | Full size (1–2% risk) |
| MEDIUM (4–5 factors) | 1:2 or better | Standard size (1% risk) |
| LOW (2–3 factors) | 1:3 minimum | Half size (0.5% risk) |
| Below threshold | — | NO TRADE |

### The R:R Math
- A strategy with 40% win rate needs average R:R of at least 1:1.5 to break even
- A strategy with 50% win rate breaks even at exactly 1:1
- The TARGET for profitable trading: 40–50% win rate with 1:2.5–1:3 average R:R = strongly profitable
- You do NOT need a high win rate — you need consistently good R:R with discipline

### Never Enter a Trade Where TP Is Blocked
- Identify ALL key levels between your entry and your target
- If there is a major resistance level (for buys) or support level (for sells) that sits BEFORE your TP at less than 1:1 distance → do not take the trade
- Liquidity pools between entry and TP1 will likely reject price before your target — factor them in

---

## 7. TRADE MANAGEMENT — ONCE IN THE TRADE

### Three Simple Actions Available
1. **Do nothing** — let the trade run to TP or SL as planned (often the best choice)
2. **Move SL to breakeven** — only after price has moved significantly in your favor (at least 1:1) or after TP1 hit
3. **Take partial profit** — at TP1 or if price enters a known resistance/liquidity zone before TP2

### Trade Management Anti-Rules (These Destroy Accounts)
1. Never CLOSE a trade early out of fear — if price hasn't hit SL or TP, the plan is still valid
2. Never MOVE your SL to breakeven too early — early moves to BE cause premature stop-outs on normal market noise
3. Never ADD to a losing position ("averaging down") — this breaks the entire R-multiple system
4. Never close a trade that is AT your SL and then watch it reverse without you — the rules exist for the long run, not this specific trade

### Breakeven Rule
- Move SL to breakeven ONLY after price has reached TP1 or has moved 1:1 in your favor
- Breakeven should only be triggered once price has proven the trade is going your way
- Moving SL to breakeven prematurely (after only a few pips of movement) = getting stopped out on normal pullbacks

---

## 8. FUNDED ACCOUNT / PROP FIRM SPECIFIC RULES

### Daily Drawdown Management
- Know your firm's daily drawdown limit (typically 3–5%)
- After hitting 50% of your daily loss limit → STOP TRADING for the day
- Never trade when emotionally compromised (angry at losses, trying to "make it back")
- The account is your employer's capital — treat it as if losing it gets you fired (because it does)

### Prop Firm Psychology (Three Dangerous States — AVOID ALL THREE)
1. **Fear**: Hesitating to take valid setups, sizing down too much, closing trades early at small profits → keeps you stagnant, prevents the edge from playing out
2. **Greed**: Oversizing, skipping TP levels, hoping for more, removing stops → causes large single losses that damage the account
3. **Overconfidence (Euphoria)**: After a winning streak, believing nothing can go wrong → most dangerous state. Leads to: removing stops, massively oversizing, skipping confluence requirements, taking impulsive entries. One euphoric trade can wipe out weeks of consistent gains.

### The Euphoria Warning
When you find yourself feeling like "nothing can go wrong" after a string of wins:
- That specific feeling is your signal to be MORE conservative, not less
- Check: Am I following my normal sizing? Am I requiring my normal confluence? Are my stops in place?
- Professional traders operate at "normal confidence" — not fear, not euphoria. The goal is emotional flatness.
- **The danger**: Euphoric traders oversize → market makes a small move against them → tiny move causes massive loss relative to their inflated position → they go from euphoria to panic in seconds → they freeze → they hold the losing trade → it compounds

### Daily Rules for Funded Accounts
- Maximum trades per day: know your number and stick to it
- If you hit your daily loss limit: done for the day — close the platform
- If you've had 3 consecutive losing trades: done for the day — wait and review
- Never increase size to "make back" losses — this is the fastest route to a blown account

---

## 9. WHAT TO LOOK FOR IN CHART ANALYSIS

### Questions to Ask Before Every Trade
1. What is the higher timeframe trend? (D1, H4) — Is my trade aligned with it?
2. Is price at a KEY LEVEL or mid-range? — Key level only
3. Is price in a discount (for buys) or premium (for sells)?
4. Is there a structural reason for my stop loss placement?
5. Is TP1 at least 1:2 R:R? Is TP1 not blocked by a major S/R level within 1:1?
6. What is the session? Is volume high enough to support this move?
7. Any high-impact news in the next 2 hours?
8. Am I in a normal emotional state — not scared, not euphoric?

### If the Answer to ANY of These Is "No" or "I'm Unsure"
**Do not take the trade.** The best traders execute only when all conditions are met. The trade you don't take because conditions weren't right costs you nothing. The trade you force because you're eager costs you real capital.

---

## 10. EXPECTANCY — THE MATHEMATICAL FOUNDATION OF EDGE

### The Expectancy Formula
```
Expectancy = (Win Rate × Average Win R) − (Loss Rate × Average Loss R)
```

**Positive expectancy** = profitable edge over a large sample. **Negative expectancy** = losing money regardless of how disciplined you are.

### Example Calculations
| Strategy | Win Rate | Avg Win | Loss Rate | Avg Loss | Expectancy |
|----------|----------|---------|-----------|----------|------------|
| A | 40% | 3R | 60% | 1R | (0.4×3)−(0.6×1) = **+0.6R** ✓ |
| B | 60% | 1R | 40% | 1R | (0.6×1)−(0.4×1) = **+0.2R** ✓ |
| C | 50% | 1R | 50% | 1.5R | (0.5×1)−(0.5×1.5) = **−0.25R** ✗ |

**Key insight**: Strategy A (40% win rate) is 3× better than Strategy B (60% win rate). Win rate alone is meaningless — EXPECTANCY is the real metric.

### Why Sally Beat John (Same System, Different Results)
Two traders using the same strategy with 55% win rate and 2R average win:
- **Sally**: Risks 1% per trade consistently. Over 100 trades: steady account growth, controlled drawdowns, survives losing streaks.
- **John**: Risks 10% when confident, 0.5% when scared. On a 5-trade losing streak (which happens even at 55% win rate), John blows his account. The system was profitable — John's sizing destroyed him.

**Lesson**: The same edge produces radically different outcomes depending on position sizing consistency. Consistent risk per trade is the bridge between having an edge and profiting from it.

### Minimum Sample Size for Validity
- Never judge a strategy on fewer than 50 trades
- A 55% win rate strategy can produce 10 losing trades in a row and still be valid
- Only after 50–100+ trades can you reliably measure whether expectancy is positive
- Abandoning a valid strategy during a normal losing streak is one of the top reasons traders fail
