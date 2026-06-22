# Risk Management Rules — AI Knowledge Base

> Risk management is more important than any entry strategy.
> The best traders are the ones who manage risk perfectly — not the ones who find perfect entries.
> Your job is not to make money on every trade. Your job is to survive long enough for your edge to play out.
> Source: Professional course notes + BabyPips School of Pipsology (Position Sizing, ATR, R:R, Costs)

---

## 1. THE CORE PHILOSOPHY

### Why Risk Management Comes Before Everything Else
Professional traders are in the business of managing RISK, not chasing profits. Every decision — entry, position size, stop placement, trade management — is a risk decision first. The moment you think about how much you'll make before how much you'll lose, you've already compromised your trading.

BabyPips states it plainly: **"Proper position sizing is THE single most important skill a forex trader should have."** It determines whether you survive to trade another day.

**The fundamental truth**: You cannot know which trade will win. The outcome of any single trade is random within a probabilistic framework. What you CAN control:
- How much you risk per trade
- Where your stop is (structural, not arbitrary)
- When you exit (TP or SL — pre-defined, never moved)
- How you manage the trade as it develops

### The Stay-Alive Principle
Capital is your tool. Without it, you have no trades. Without trades, your edge cannot manifest over a series. The #1 job of a new trader is to **STAY ALIVE** — protect the account at all costs. Profits come after consistency is established.

---

## 2. POSITION SIZING AND RISK PER TRADE

### Standard Risk Rules
- **Retail trading**: Risk 1–2% of account per trade (1% for newer traders, 2% max for experienced)
- **Prop firm / funded account**: Typically 0.5–1% per trade (depends on firm's daily drawdown limit)
- **Never exceed 2% per trade** regardless of how confident you feel
- **Scaling rule**: As your account grows, your PERCENTAGE stays the same — the dollar amount scales naturally

### BabyPips Position Size Formula
```
Position Size (lots) = Account Risk ($) ÷ (Stop Loss in pips × Pip Value per lot)
```

**Step-by-step example**:
- Account size: $10,000
- Risk per trade: 1% = $100
- Stop loss: 20 pips
- Pip value (EUR/USD standard lot): $10/pip
- Position Size = $100 ÷ (20 × $10) = $100 ÷ $200 = **0.5 lots**

**Critical principle**: Your stop loss placement (driven by structure and ATR) determines your position size — NEVER the other way around. Set the structural stop first, then size accordingly. Never widen your stop to fit a larger position.

### Pip Value Reference (BabyPips)
| Pair Type | Pip Value per Standard Lot (USD account) |
|-----------|------------------------------------------|
| XXX/USD (e.g. EUR/USD, GBP/USD) | ~$10 per pip |
| USD/XXX (e.g. USD/JPY, USD/CAD) | ~$10 per pip (approx.) |
| Cross pairs (e.g. EUR/GBP) | Varies — calculate via broker or tool |

### Prop Firm Risk Calculation
```
Risk per trade = (Daily Max Drawdown × 50%) ÷ Number of Trades Per Day
```
**Example**: 5% daily max, 5 trades/day → 5% × 50% ÷ 5 = **0.5% per trade**
The 50% buffer ensures a bad day doesn't trigger a firm violation.

### The Consistent Risk Rule
- Keep risk EXACTLY the same on every single trade
- Never increase size because a setup looks especially good
- Scale down during drawdown; scale back up only after returning to consistency
- Inconsistent sizing makes it impossible to measure your true edge

---

## 3. ATR-BASED STOP LOSS SIZING (BabyPips — Welles Wilder)

### Why ATR Matters for Stops
The **Average True Range (ATR)** measures how much price moves per period on average. Placing stops without considering ATR leads to being stopped out by normal market noise before the trade idea plays out.

**ATR stop formula**:
```
Stop Distance = ATR (14-period) × 1.5 to 2.0
```

**Example**: If the 1-hour ATR = 15 pips → minimum stop = 22–30 pips
Using a 10-pip stop on a pair with a 15-pip ATR = guaranteed stop-out by noise.

### ATR and Session Volatility
- ATR **expands** during London open (08:00 GMT) and NY open (13:00 GMT)
- ATR **contracts** during Asian session and between sessions
- Use **ATR at the time of your trade**, not average ATR — if you enter during London open, ATR is already expanding
- Rule: if ATR at entry > your structural stop distance, widen the stop to at least 1.5× ATR to survive session volatility

### ATR and Bollinger Bands (Volatility Combo)
- High ATR + expanding Bollinger Bands = strong trending move → trail stops, don't exit early
- Low ATR + contracting Bollinger Bands (squeeze) = consolidation → breakout coming, reduce size until direction confirmed
- ATR returning to low after expansion = momentum fading → consider partial exit or tighten trailing stop

---

## 4. THE R-MULTIPLE SYSTEM

### What Is R-Multiple?
R-multiple (R) = ratio of your profit or loss relative to what you RISKED.
- Risked $500, made $1,500 → **3R trade**
- Risked $500, lost $500 → **-1R trade**
- Risked $500, lost $750 → **-1.5R trade** (you violated your stop loss)

### Why Think in R Instead of Dollars
- Dollar thinking is emotional and inconsistent across different account sizes
- R is universal — a 3R trade means the same whether the account is $1,000 or $1,000,000
- R tells you the true quality of a trade, not the dollar amount

### R-Multiple Rules
- **1R minimum**: If setup doesn't offer at least 1:1 reward-to-risk, pass
- **2R minimum for standard entries**: TP1 must be at least 2R from entry
- **3R+ = high-quality trade**: These are the trades that compound accounts
- **A green trade with 0.3R is a BAD trade** — made money but poor process
- **A red trade at exactly -1R is a GOOD trade** — followed rules perfectly

---

## 5. RISK-REWARD RATIO

### What It Is
- R:R compares potential profit to potential loss on any given trade
- 1:2 R:R = for every $1 at risk, you expect to gain $2
- BabyPips: "Risking $1 to make $1 (1:1) means you need to win 50%+ just to break even after spread"

### Minimum Win Rate at Different R:R Ratios (BabyPips Math)
| Risk:Reward | Min. Win Rate to Break Even |
|-------------|----------------------------|
| 1:1 | 50% |
| 1:2 | 33% |
| 1:3 | 25% |
| 1:4 | 20% |

**Key insight**: At 1:3 R:R you only need to WIN 1 in 4 trades to break even. This is why high R:R trades with confluence are so powerful — they require far less accuracy than most traders realise.

### Minimum R:R by Setup Quality
| Confluence Score | Minimum R:R | Position Size |
|-----------------|-------------|--------------|
| HIGH (6+ factors) | 1:2 or better | Full size (1–2% risk) |
| MEDIUM (4–5 factors) | 1:2 or better | Standard size (1% risk) |
| LOW (2–3 factors) | 1:3 minimum | Half size (0.5% risk) |
| Below threshold | — | NO TRADE |

### Never Enter When TP Is Blocked
- Map ALL key levels between your entry and TP before taking the trade
- If a major S/R level sits BEFORE your TP at less than 1:1 distance → skip the trade
- "Blocked TP" is one of the most common reasons otherwise valid setups fail

---

## 6. STOP LOSS PLACEMENT

### The Only Valid Rule
**Your stop must be placed at the level where your trade idea is WRONG — the structural invalidation point.**

A valid stop IS:
- Below the swing low you're trading from (for longs), with 3–5 pip buffer below the wick
- Above the swing high you're trading from (for shorts), with 3–5 pip buffer above the wick
- Beyond the demand/supply zone (price closing beyond = setup invalidated)
- Beyond the order block you entered from
- At minimum 1.5× ATR from entry to absorb normal session noise

### Stop Loss Formula
```
BUY trades: SL = Swing Low − Buffer (3–5 pips or nearest structural level below)
SELL trades: SL = Swing High + Buffer (3–5 pips or nearest structural level above)
```

### Stop Loss Anti-Rules (Never Do These)
1. Never MOVE the stop to a WORSE position (wider) — #1 account-destroying behaviour
2. Never REMOVE a stop because "the trade looks like it'll come back"
3. Never use a mental stop — your emotional self in the trade will not honour it
4. Never place stop exactly at a swing high/low — always add buffer (price wicks through these frequently)
5. Never tighten a stop just because a newer, slightly better level appeared — if it wasn't your original plan, leave it

### Spread Awareness on Stop Loss
- Spread widens dramatically during news events and Asian session low-liquidity periods
- Add extra buffer to your stop if holding through a news event
- Tighter spreads during London/NY overlap = more precise stop placement possible
- Factor spread cost into your pip target: a 10-pip target with 2-pip spread = only 8 pips of real profit

---

## 7. TAKE PROFIT STRATEGY

### Multiple Take Profit Levels (TP1, TP2, TP3)

#### TP1 — Security Lock (1:1 to 1:2 R:R)
- **Purpose**: Lock in profit and create a risk-free trade
- **Action**: Close 30–50% of position at TP1
- **After TP1 hit**: Move stop loss to BREAKEVEN on remaining position — trade is now risk-free

#### TP2 — Main Target (1:2 to 1:3 R:R)
- **Purpose**: Next key structural level or liquidity pool
- **Action**: Close another 30–40% of position
- **Placement rule**: Set TP2 just BEFORE the next swing high (buys) or swing low (sells) — 3–5 pip buffer

#### TP3 — Extended Target (1:4 to 1:6+ R:R)
- **Purpose**: Let remaining position run to the next major structural target
- **Management**: Trail the stop as price makes new highs/lows in your favour

### Take Profit Rules
- NEVER place TP exactly AT a swing high (buys) or swing low (sells) — price reacts AT those levels
- Place TP just BEFORE the nearest key level — always leave a buffer
- Liquidity pools (equal highs/lows, previous session highs/lows) = high-probability TP targets
- If price approaches your TP and forms a strong reversal pattern, consider closing early for that specific bar

---

## 8. TRADE MANAGEMENT

### Three Available Actions Once in the Trade
1. **Do nothing** — let price run to TP or SL as planned (often the best choice)
2. **Move SL to breakeven** — only after price reaches TP1 or moves 1:1 in your favour
3. **Take partial profit** — at TP1 or if price enters a known resistance/liquidity zone before TP2

### Trade Management Anti-Rules
1. Never close a trade early out of fear — if price hasn't hit SL or TP, the plan is still valid
2. Never move SL to breakeven TOO EARLY — premature BE moves cause stop-outs on normal pullbacks
3. Never ADD to a losing position (averaging down) — breaks the entire R-multiple system
4. Never remove the stop because you "believe it will come back"

### Breakeven Rule
- Move SL to BE ONLY after price has reached TP1 or moved 1:1 in your favour
- Moving SL to BE after only a few pips = getting stopped out on normal market noise

### Trailing Stop Strategy
- Trail stop below each new higher low (for longs) as the trade progresses
- Only trail after the trade has moved at least 1:1 in your favour
- Use ATR to determine how far behind price to trail (1–1.5× ATR)
- Aggressive trailing → more likely to be stopped out by noise but locks in more gain
- Conservative trailing → less likely stopped out but gives back more on reversal

---

## 9. TRADING COSTS — THE HIDDEN RISK (BabyPips)

### Spread Cost in Risk Management
- Every trade has an entry cost equal to the spread
- At the moment of entry, you are immediately down by the spread amount
- Example: 2-pip spread on EUR/USD = your trade is -$20 (standard lot) the instant it opens
- Always include spread in your pip calculation:
  - **True TP distance** = TP pips − spread pips
  - **True SL distance** = SL pips + spread pips (you need price to move further in your favour before your SL is breached)

### Swap/Rollover Cost Risk
- Positions held overnight incur a **swap charge** (or credit) based on interest rate differential
- Negative swap = a daily cost that compounds against your position
- Example: Short AUD/JPY with negative swap = losing pips daily just from holding
- Rule: For swing trades held multiple days, calculate total expected swap cost and factor into your R:R
- Avoid holding negative-swap positions over weekends (triple swap charged on Wednesday night for most brokers)

### Commission Calculation
- Some brokers charge per-lot commissions instead of (or in addition to) spread
- Example: $7 per round-trip lot → on a 0.1 lot trade = $0.70 commission
- Include commission in your pip calculation for accurate R:R

---

## 10. LEVERAGE RISK (BabyPips Warning)

### Why Low Leverage Keeps You Alive
- BabyPips: "Low leverage allows new forex traders to survive"
- High leverage amplifies BOTH wins AND losses — a 2% price move at 50:1 = 100% account loss
- Over-leveraging is the #1 cause of retail account blow-ups

### Effective Leverage Formula
```
Effective Leverage = Total Value of Open Positions ÷ Account Equity
```
- $10,000 account + $50,000 open positions = 5:1 effective leverage ✓
- $10,000 account + $500,000 open positions = 50:1 effective leverage ✗ (extremely dangerous)

**Recommended effective leverage**: 5:1 to 10:1 — regardless of broker maximum offered.

### Currency Correlation and Leverage Risk
- If you are long EUR/USD AND long GBP/USD simultaneously → you are DOUBLY exposed to USD weakness
- These correlated pairs amplify your effective exposure — treat correlated pairs as one combined position
- Example: 1% risk on EUR/USD + 1% risk on GBP/USD (both short USD) = effectively 2% risk on USD direction

---

## 11. FUNDED ACCOUNT / PROP FIRM RULES

### Daily Drawdown Management
- Know your firm's daily drawdown limit (typically 3–5%)
- After hitting 50% of your daily loss limit → STOP TRADING for the day
- Never trade when emotionally compromised (angry at losses, trying to "make it back")
- The account is your employer's capital — treat losing it as equivalent to getting fired (because it is)

### Three Dangerous States
1. **Fear**: Hesitating at valid setups, closing early → prevents edge from playing out
2. **Greed**: Oversizing, skipping TPs, removing stops → causes single catastrophic losses
3. **Euphoria**: After winning streak → "nothing can go wrong" feeling → most dangerous state

### Daily Rules for Funded Accounts
- Maximum trades per day: set a number, stick to it
- Hit daily loss limit → close platform, done for the day
- Three consecutive losing trades → done for the day, wait and review
- Never increase size to "make back" losses — fastest route to a blown account

---

## 12. PRE-TRADE CHECKLIST

### Questions to Ask Before Every Trade
1. What is the higher TF trend? (D1, H4) — Is my trade aligned?
2. Is price at a KEY LEVEL or mid-range? — Key level ONLY
3. Is price in discount (for buys) or premium (for sells)?
4. Is there a structural reason for my SL placement?
5. Have I calculated ATR to ensure my stop absorbs normal volatility?
6. Is TP1 at least 1:2 R:R? Is TP1 not blocked by a major S/R level within 1:1?
7. What session is this? Is volume high enough to support the move?
8. Any high-impact news in the next 2 hours?
9. Am I in a neutral emotional state — not scared, not euphoric?
10. Have I accounted for spread and swap costs in my R:R calculation?

### If ANY Answer Is "No" or "I'm Unsure"
**Do not take the trade.** The trade you skip costs nothing. The trade you force costs real capital.

---

## 13. EXPECTANCY — THE MATHEMATICAL FOUNDATION

### The Expectancy Formula
```
Expectancy = (Win Rate × Average Win R) − (Loss Rate × Average Loss R)
```

### Example Calculations
| Strategy | Win Rate | Avg Win | Loss Rate | Avg Loss | Expectancy |
|----------|----------|---------|-----------|----------|------------|
| A | 40% | 3R | 60% | 1R | (0.4×3)−(0.6×1) = **+0.6R** ✓ |
| B | 60% | 1R | 40% | 1R | (0.6×1)−(0.4×1) = **+0.2R** ✓ |
| C | 50% | 1R | 50% | 1.5R | (0.5×1)−(0.5×1.5) = **−0.25R** ✗ |

**Key insight**: Strategy A (40% win rate, 3R avg) beats Strategy B (60% win rate, 1R avg) by 3×. Win rate means nothing without R:R context.

### Minimum Sample Size
- Never judge a strategy on fewer than 50 trades
- A valid edge can produce 10 consecutive losing trades and still be profitable at 50+ trades
- Only after 50–100+ trades can you reliably measure whether expectancy is positive
- Abandoning a valid strategy during a normal losing streak is one of the top reasons traders fail
