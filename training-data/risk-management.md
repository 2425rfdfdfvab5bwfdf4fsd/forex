# Risk Management Rules — AI Knowledge Base

> Risk management is more important than any entry strategy.
> The best traders are the ones who manage risk perfectly — not the ones who find perfect entries.
> Your job is not to make money on every trade. Your job is to survive long enough for your edge to play out.
> Source: Proprietary course notes + BabyPips School of Pipsology (Position Sizing, Risk-Reward)

---

## 1. THE CORE PHILOSOPHY

### Why Risk Management Comes Before Everything Else
Professional traders are in the business of managing RISK, not chasing profits. Every decision — entry, position size, stop placement, trade management — is a risk decision first. The moment you start thinking about how much you'll make before thinking about how much you'll lose, you've already compromised your trading.

BabyPips states it plainly: **"Proper position sizing is THE single most important skill a forex trader should have."** It determines whether you survive to trade another day, and it keeps you from blowing your account on a single setup.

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

### BabyPips Position Size Formula
```
Position Size (lots) = (Account Risk in $) ÷ (Stop Loss in pips × Pip Value per lot)
```

**Step-by-step example**:
- Account size: $10,000
- Risk per trade: 1% = $100
- Stop loss: 20 pips
- Pip value (EUR/USD standard lot): $10 per pip
- Position Size = $100 ÷ (20 × $10) = $100 ÷ $200 = **0.5 lots (mini lot)**

**Why this formula matters**: Your stop loss placement (driven by structure) determines your position size — NOT the other way around. Never widen your stop to accommodate a larger position. Set your structural stop first, then calculate size.

### Pip Value Calculations (BabyPips Reference)
| Pair Type | Pip Value (per standard lot, USD account) |
|-----------|------------------------------------------|
| USD/XXX (e.g. USD/JPY) | ~$10 per pip |
| XXX/USD (e.g. EUR/USD) | ~$10 per pip |
| Cross pairs (e.g. EUR/GBP) | Varies — calculate via broker |

### Prop Firm Risk Calculation (Critical Formula)
If you take multiple trades per day, you must divide your max daily loss across all expected trades:
```
Risk per trade = (Daily Max Drawdown × 50%) ÷ Number of Trades Per Day
```
**Example**: 5% daily max drawdown, 5 trades per day → 5% × 50% ÷ 5 = **0.5% per trade**
The 50% buffer ensures a losing day doesn't hit the full daily limit and trigger a violation.

### The Consistent Risk Rule
- Keep risk EXACTLY the same on every single trade — do not increase size because a setup looks great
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
- R tells you the true quality of a trade, not the dollar amount

### R-Multiple Rules
- **+1R minimum**: If the setup does not offer at least 1:1 reward-to-risk, do not take it
- **2R minimum for standard entries**: Only enter setups where TP1 is at least 2R from entry
- **3R+ = high-quality trade**: These are the trades that grow accounts
- **A green trade with 0.3R is a BAD trade** — you made money but the process was poor
- **A red trade at exactly -1R is a GOOD trade** — you followed your rules perfectly

### Tracking and Journalling R-Multiples
Every trade should be journalled with:
1. Setup type and confluence factors
2. Entry price, SL price, TP price
3. Actual exit price
4. R-multiple achieved (not just P&L in dollars)
5. Notes: did you follow the plan?

After 20+ trades, review your average R per trade. If your win rate is 40% but your average win is 3R and average loss is 1R, you are profitable: (0.4 × 3) - (0.6 × 1) = 1.2R average per trade = profitable.

---

## 4. RISK-REWARD RATIO (BabyPips + Advanced Framework)

### What Is Risk-Reward Ratio?
- Risk-reward ratio compares the potential profit of a trade to its potential loss
- A 1:2 RR means: for every $1 you risk, you expect to gain $2
- BabyPips: "Risking $1 to make $1 (1:1) means you must win 50%+ just to break even after spread costs"

### Minimum R:R Requirements by Entry Quality

| Confluence Score | Minimum R:R | Position Size |
|-----------------|-------------|--------------|
| HIGH (6+ factors) | 1:2 or better | Full size (1–2% risk) |
| MEDIUM (4–5 factors) | 1:2 or better | Standard size (1% risk) |
| LOW (2–3 factors) | 1:3 minimum | Half size (0.5% risk) |
| Below threshold | — | NO TRADE |

### The R:R Math (BabyPips Verified)
- A strategy with 40% win rate needs average R:R of at least 1:1.5 to break even
- A strategy with 50% win rate breaks even at exactly 1:1
- The TARGET for profitable trading: 40–50% win rate with 1:2.5–1:3 average R:R = strongly profitable
- You do NOT need a high win rate — you need consistently good R:R with discipline

### Minimum Win Rate Required at Different R:R Ratios
| Risk:Reward | Minimum Win Rate to Break Even |
|-------------|-------------------------------|
| 1:1 | 50% |
| 1:2 | 33% |
| 1:3 | 25% |
| 1:4 | 20% |

**Insight**: At 1:3 R:R you only need to WIN 1 in 4 trades to break even. This is why high R:R trades are so powerful — they require far less accuracy.

### Never Enter a Trade Where TP Is Blocked
- Identify ALL key levels between your entry and your target
- If there is a major resistance level (for buys) or support level (for sells) that sits BEFORE your TP at less than 1:1 distance → do not take the trade

---

## 5. STOP LOSS PLACEMENT

### The Only Valid Stop Loss Rule
**Your stop loss must be placed at the level where your trade IDEA IS WRONG — the structural invalidation point.**

A stop IS:
- Below the swing low you're trading from (for longs), with 3–5 pip buffer below the wick
- Above the swing high you're trading from (for shorts), with 3–5 pip buffer above the wick
- Beyond the demand zone or supply zone (if price closes beyond the zone, the setup is invalidated)
- Beyond the order block you entered from

### Stop Loss Formula
```
For BUY trades: SL = Swing Low - Buffer (3-5 pips or nearest structure below)
For SELL trades: SL = Swing High + Buffer (3-5 pips or nearest structure above)
```

### Stop Loss Anti-Rules (Never Do These)
1. Never MOVE your stop loss to a WORSE position (wider) — this is the #1 account-destroying behavior
2. Never remove a stop loss because "the trade looks like it'll come back"
3. Never put a mental stop loss instead of a hard stop — emotions WILL cause you to hold longer than planned
4. Never place your stop exactly at a swing low/high — always add a buffer (price wicks through these levels frequently)

### Spread Awareness on Stop Loss
- Remember that spread widens during news events and low-liquidity periods (Asian session)
- Add extra buffer to your stop during high-impact news if you are in a trade
- Tighter spreads during London/NY overlap = more precise stop placement possible

---

## 6. TAKE PROFIT STRATEGY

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
- **Placement rule**: Set TP2 just BEFORE the next swing high (for buys) or swing low (for sells)

#### TP3 — Extended Target (Let It Run)
- **Target**: 1:4 to 1:6+ risk-reward from entry
- **Purpose**: For the remaining position, let it run to the next major structural target
- **Management**: Trail the stop as price makes new highs/lows in your favor

### Take Profit Placement Rules
- NEVER place TP exactly AT a swing high (for buys) or swing low (for sells) — price reacts AT those levels
- Place TP1 just BEFORE the nearest key level — give it a 3–5 pip buffer on the near side
- Place TP2 and TP3 at logical structural targets where liquidity pools exist
- Liquidity pools (equal highs, equal lows, previous session highs/lows) = high-probability TP levels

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
- Moving SL to breakeven prematurely (after only a few pips of movement) = getting stopped out on normal pullbacks

---

## 8. LEVERAGE RISK (BabyPips Warning)

### Why Low Leverage Keeps You Alive
- BabyPips: "Low leverage allows new forex traders to survive"
- High leverage amplifies BOTH wins AND losses — a 2% move against you at 50:1 leverage = 100% loss
- Most retail traders who blow accounts do so because of excessive leverage, not bad entries
- **Recommended effective leverage for new traders**: 5:1 to 10:1 — regardless of what the broker offers

### Effective Leverage Formula
```
Effective Leverage = (Total value of open positions) ÷ (Account equity)
```
- If you have a $10,000 account and open $50,000 worth of positions → 5:1 effective leverage ✓
- If you have a $10,000 account and open $500,000 of positions → 50:1 effective leverage ✗ (dangerous)

### Leverage and Margin Call Risk
- The closer your positions are to using all your margin, the closer you are to a margin call
- Rule: Never use more than 20–25% of your available margin at any one time
- Margin calls happen fast — a sudden news spike can wipe an over-leveraged account in minutes

---

## 9. FUNDED ACCOUNT / PROP FIRM SPECIFIC RULES

### Daily Drawdown Management
- Know your firm's daily drawdown limit (typically 3–5%)
- After hitting 50% of your daily loss limit → STOP TRADING for the day
- Never trade when emotionally compromised (angry at losses, trying to "make it back")
- The account is your employer's capital — treat it as if losing it gets you fired (because it does)

### Three Dangerous Psychological States — AVOID ALL THREE
1. **Fear**: Hesitating to take valid setups, sizing down too much, closing trades early at small profits → keeps you stagnant, prevents the edge from playing out
2. **Greed**: Oversizing, skipping TP levels, hoping for more, removing stops → causes large single losses that damage the account
3. **Overconfidence (Euphoria)**: After a winning streak, believing nothing can go wrong → most dangerous state. Leads to oversizing, removing stops, and one catastrophic loss that wipes out weeks of gains.

### Daily Rules for Funded Accounts
- Maximum trades per day: know your number and stick to it
- If you hit your daily loss limit: done for the day — close the platform
- If you've had 3 consecutive losing trades: done for the day — wait and review
- Never increase size to "make back" losses — this is the fastest route to a blown account

---

## 10. WHAT TO LOOK FOR IN CHART ANALYSIS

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

## 11. EXPECTANCY — THE MATHEMATICAL FOUNDATION OF EDGE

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

### Minimum Sample Size for Validity
- Never judge a strategy on fewer than 50 trades
- A 55% win rate strategy can produce 10 losing trades in a row and still be valid
- Only after 50–100+ trades can you reliably measure whether expectancy is positive
- Abandoning a valid strategy during a normal losing streak is one of the top reasons traders fail
