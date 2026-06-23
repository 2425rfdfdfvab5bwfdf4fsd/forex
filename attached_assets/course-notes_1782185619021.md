# Trading Course Notes — AI Knowledge Base

> Built from 6 professional trading courses + BabyPips School of Pipsology (full curriculum).
> This is the AI's complete knowledge base for generating structured trade predictions.

---

## 0. FOREX FUNDAMENTALS (BabyPips School of Pipsology)

### What Is Forex?
- Forex (foreign exchange) is the simultaneous buying of one currency and selling of another
- Traded in **currency pairs** — e.g. EUR/USD means buying Euros while selling US Dollars
- The forex market is the largest financial market in the world (~$7.5 trillion daily volume)
- It operates 24 hours a day, 5 days a week across overlapping global sessions
- No central exchange — it is a decentralised, over-the-counter (OTC) market

### Currency Pair Types
- **Major Pairs**: Always include USD. Highest liquidity, tightest spreads.
  - EUR/USD, GBP/USD, USD/JPY, USD/CHF, USD/CAD, AUD/USD, NZD/USD
- **Minor Pairs (Crosses)**: No USD. Slightly wider spreads.
  - EUR/GBP, GBP/JPY, EUR/JPY, AUD/JPY, GBP/AUD, EUR/AUD
- **Exotic Pairs**: One major + one emerging market currency. Wide spreads, low liquidity.
  - USD/TRY, USD/ZAR, EUR/HUF — avoid for precision trading

### Currency Correlations (BabyPips Framework)
- Correlations range from **-1 to +1** (the correlation coefficient)
- **Positive correlation (+1)**: Pairs move in the same direction (e.g. EUR/USD and GBP/USD)
- **Negative correlation (-1)**: Pairs move in opposite directions (e.g. EUR/USD and USD/CHF)
- **No correlation (0)**: No discernible relationship between movements

**Key correlations to know:**
- EUR/USD is **positively correlated** with GBP/USD and AUD/USD
- EUR/USD is **negatively correlated** with USD/CHF and USD/JPY
- Gold (XAU/USD) is **positively correlated** with EUR/USD and negatively with USD/JPY

**Why this matters for predictions:**
- If EUR/USD and GBP/USD analysis agree (both show buys) → higher confidence in USD weakness theme
- If you're bullish EUR/USD, you must be bearish USD/CHF by extension — never bet both directions on USD simultaneously
- Correlation breaks down during major news events — do not rely on it during NFP, FOMC, CPI

### What Is a Pip?
- A **pip** is the smallest standard price movement in a currency pair
- Most pairs: pip = 0.0001 (4th decimal) — e.g. EUR/USD 1.1050 → 1.1051 = 1 pip
- JPY pairs: pip = 0.01 (2nd decimal) — e.g. USD/JPY 145.00 → 145.01 = 1 pip
- **Pipette** = fractional pip = 1/10th of a pip (5th decimal on most pairs, 3rd on JPY)

### Lots and Position Sizing
| Lot Type | Units | Approx. Pip Value (USD account) |
|----------|-------|--------------------------------|
| Standard | 100,000 | ~$10/pip |
| Mini | 10,000 | ~$1/pip |
| Micro | 1,000 | ~$0.10/pip |
| Nano | 100 | ~$0.01/pip |

### Leverage and Margin
- **Leverage** = borrowed capital to control a larger position
- 100:1 leverage → $1,000 controls $100,000 (one standard lot)
- **Margin** = the deposit required to open a leveraged position
- **Recommended effective leverage**: 5:1 to 10:1 for disciplined traders — regardless of broker maximum
- Over-leveraging is the #1 cause of retail account blow-ups

### Forex Order Types (BabyPips)
- **Market Order**: Execute immediately at current best price. Subject to slippage.
- **Limit Order**: Buy below current price / Sell above current price. Only fills at your specified price or better.
- **Stop Order (Buy Stop / Sell Stop)**: Buy above current price / Sell below current price. Used for breakout entries.
- **Stop-Limit Order**: A stop order that converts to a limit order when triggered — prevents slippage but may not fill.
- **OCO (One-Cancels-Other)**: Two orders simultaneously — if one fills, the other cancels automatically.

**Slippage**: When execution price differs from expected price. Worst during news events and low-liquidity periods. Always use limit orders for entries when possible to avoid slippage.

### Trading Costs (BabyPips — Spreads, Swaps, Commissions)
- **Spread**: Difference between Bid and Ask — the primary broker fee built into each trade
- Typical spreads: EUR/USD 0.5–1.5 pips (ECN broker), wider on exotics and during news
- **Commission**: Some brokers charge a fixed commission per lot instead of (or in addition to) spread
- **Swap/Rollover**: Interest paid or earned for holding a position overnight
  - Based on the interest rate differential between the two currencies in the pair
  - Can be positive (you earn) or negative (you pay) depending on direction and pair
  - JPY pairs: often pay positive swap on long positions due to Japan's near-zero rates
- **Rule**: Always factor spread into your pip target — a 10-pip target with a 3-pip spread means only 7 pips of real profit

---

## 1. FUNDAMENTAL ANALYSIS (BabyPips Framework)

### What Is Fundamental Analysis?
Fundamental analysis looks at the broader economic picture to forecast currency direction. It examines a country's economic indicators, central bank policy, political events, and social forces that affect supply and demand for currencies.

**Key principle**: In the long run, currency prices are driven by economic fundamentals (growth, inflation, interest rates). In the short term, technical analysis governs price movement. Both are needed for high-confidence predictions.

### The Most Important Economic Indicators

#### 1. Interest Rate Decisions (Most Impactful)
- Set by central banks (Fed, ECB, BOE, BOJ, RBA, etc.)
- **Higher interest rates** → currency strengthens (attracts foreign capital seeking higher yield)
- **Lower interest rates** → currency weakens (capital flows to higher-yielding alternatives)
- It is not just the rate itself — it is the **expectation and forward guidance** that moves markets
- "Buy the rumour, sell the fact": markets often price in rate changes weeks before the announcement

#### 2. Non-Farm Payrolls (NFP) — US Employment
- Released: First Friday of every month, 13:30 GMT
- Impact: **Highest single-data-point impact** in the entire forex market
- Measures the number of jobs added to the US economy (excluding farming sector)
- **Better than expected** → USD strengthens. **Worse than expected** → USD weakens.
- Volatility rule: Spreads widen dramatically around NFP. Avoid trading 15 minutes before or after unless experienced.

#### 3. Consumer Price Index (CPI) — Inflation
- Measures the change in price of a basket of consumer goods and services
- **Rising CPI** = rising inflation → central bank may RAISE rates → currency strengthens
- **Falling CPI** = disinflation → central bank may CUT rates → currency weakens
- Core CPI (excludes food and energy) is watched more closely than headline CPI

#### 4. Gross Domestic Product (GDP)
- Measures the total economic output of a country
- **Expanding GDP** = economic growth → currency tends to strengthen
- **Contracting GDP** (two consecutive negative quarters = recession) → currency weakens
- GDP is a lagging indicator — markets often price in the direction before official release

#### 5. Unemployment Rate
- High unemployment → weak economy → central bank pressure to lower rates → currency weakens
- Low unemployment → tight labour market → inflationary pressure → rate hike expectations → currency strengthens

#### 6. Retail Sales
- Measures consumer spending, which drives 60–70% of most Western economies
- Strong retail sales → consumer confidence → growth expectations → currency up

#### 7. PMI (Purchasing Managers' Index)
- Survey of business purchasing managers on new orders, production, employment
- **Above 50** = economic expansion. **Below 50** = contraction.
- Released monthly before GDP data — acts as an early GDP predictor

### Central Banks — Who Controls the Currency
| Currency | Central Bank | Acronym |
|----------|-------------|---------|
| USD | Federal Reserve | Fed / FOMC |
| EUR | European Central Bank | ECB |
| GBP | Bank of England | BOE |
| JPY | Bank of Japan | BOJ |
| AUD | Reserve Bank of Australia | RBA |
| CAD | Bank of Canada | BOC |
| CHF | Swiss National Bank | SNB |

**FOMC Meetings**: The Federal Reserve's Open Market Committee meets 8 times per year to set US interest rates. These meetings cause the highest USD volatility of any scheduled event.

### Carry Trade (BabyPips Framework)
- A carry trade = borrow a **low-interest-rate currency** and invest in a **high-interest-rate currency** to earn the interest rate differential (IRD)
- Example: Sell JPY (near-0% rate), Buy AUD (higher rate) → earn the daily swap on the position
- Carry trades work in **low-volatility, trending environments** — they unwind violently during risk-off events
- AUD/JPY and NZD/JPY are classic carry trade pairs
- **Risk-on** environment = carry trades build (higher-yield currencies strengthen vs JPY, CHF)
- **Risk-off** environment = carry trades unwind (JPY and CHF surge as safe havens)

### News Trading Rules (BabyPips Recommended)
1. **Check the economic calendar EVERY morning** before charting — know what is coming
2. High-impact events = avoid new entries 30 minutes before and 15 minutes after the release
3. If already in a trade when news hits → ensure your stop loss is in place and consider partial close
4. Do NOT try to trade the exact moment of news — spreads spike, slippage is severe, direction is random in the first 60 seconds
5. The best news-based trade is the **post-news continuation** — wait for the spike to resolve, then trade the new direction with technical confirmation

---

## 2. HOW TO READ CANDLESTICKS

### Candle Basics
- **Green candle (Bullish)**: Opens at BOTTOM of body, closes at TOP — price went up
- **Red candle (Bearish)**: Opens at TOP of body, closes at BOTTOM — price went down
- **Upper wick**: The highest price reached — buyers tried to push higher but got rejected
- **Lower wick**: The lowest price reached — sellers tried to push lower but got rejected
- **Doji**: Very small body (open ≈ close) — indecision between buyers and sellers

### Candle Body Size = Momentum
- **Large body** = strong momentum — one side dominated entirely
- **Small body** = weak momentum — neither side winning convincingly
- **Doji at a KEY LEVEL** = very significant signal — trend exhaustion at S/R or order block
- **Doji mid-range** = ignore — just means consolidation

### Momentum GAIN Signals
- Candles growing LARGER each consecutive bar = momentum accelerating
- Tight price movement with NO wide swings in opposite direction = dominant side in control
- Multiple consecutive same-colour candles = sustained directional pressure

### Momentum LOSS Signals (Warning — Possible Reversal)
- Candles SHRINKING each bar in trend direction = momentum fading
- First opposite-colour candle after a run = sellers/buyers starting to step in
- Wide swings suddenly appearing after tight movement = dominant side losing control

### Reading Trend From Candles
- **Uptrend**: More green than red, price making Higher Highs and Higher Lows (HH/HL)
- **Downtrend**: More red than green, price making Lower Highs and Lower Lows (LH/LL)
- **Range/Indecision**: Mix of colours moving sideways — wait for breakout

---

## 3. MARKET STRUCTURE — THE FOUNDATION OF ALL TRADING

### The Three Market States (BabyPips + SMC)
All markets spend most of their time in one of three states: **trending up**, **trending down**, or **ranging**. Identifying the state correctly is the foundation of all analysis.

### Uptrend (Bullish) — Higher Highs and Higher Lows
- Series of Higher Highs (HH) and Higher Lows (HL)
- Buyers active, driving prices up and buying dips quickly
- Trend remains valid as long as price doesn't break below the last HL
- Lean toward LONG entries on pullbacks to HL zones

### Downtrend (Bearish) — Lower Highs and Lower Lows
- Series of Lower Highs (LH) and Lower Lows (LL)
- Sellers in control — lean toward SHORT entries on rallies to LH zones
- Trend valid as long as price doesn't break above the last LH

### Ranging/Sideways Market
- Same highs and same lows — neither buyers nor sellers winning
- Look for trades from BOTH extremes (buy from support, sell from resistance)
- Expect range extremes to be swept before meaningful breakout

### Break of Structure (BOS) and Change of Character (CHoCH)
- **Bullish BOS**: Price closes ABOVE last confirmed swing high → bullish trend confirmed
- **Bearish BOS**: Price closes BELOW last confirmed swing low → bearish trend confirmed
- **CHoCH**: First warning sign of trend turning — not confirmed, just a signal to watch
  - In downtrend: first Higher High = CHoCH (watch for BOS to confirm)
  - In uptrend: first Lower Low = CHoCH (watch for BOS to confirm)
- Wait for BOS to confirm CHoCH before entering — CHoCH alone can be a fakeout

### External Structure vs. Internal Structure (Critical)
- **External Structure** = major swing highs/lows on the HIGHER timeframe (Daily/H4) — defines the real trend
- **Internal Structure** = price action BETWEEN those swing points — minor sub-trends
- **The trap**: Traders zoom in, see internal lower highs/lows, go short — get stopped out because external structure is bullish
- **Rule**: NEVER trade internal structure against external structure

### Strong vs. Weak Highs and Lows
- **Strong High** = the high that CAUSED a bearish BOS — proven level, price will respect it
- **Weak High** = has NOT caused a bearish BOS — price will likely return and take it out
- **Strong Low** = caused a bullish BOS — proven support
- **Weak Low** = has not caused a bullish BOS — likely to be swept

---

## 4. SUPPORT AND RESISTANCE

### What Support and Resistance Are
- **Support** = a price "floor" — buyers step in, preventing further decline
- **Resistance** = a price "ceiling" — sellers step in, preventing further advance
- More touches = stronger level (more orders clustered there)

### How S/R Forms
1. Previous swing highs and lows — most important natural levels
2. Round numbers: 1.1000, 1.2000, 150.00 (JPY) — psychological clusters
3. Previous weekly/daily high and low closes
4. High-volume zones from the past

### Role Reversal — Broken S/R Swaps Roles
- Broken support → becomes resistance (break-and-retest short opportunity)
- Broken resistance → becomes support (break-and-retest long opportunity)
- This is one of the most reliable and repeatable phenomena in all of technical analysis

### S/R Cheat Sheet
| Situation | Action |
|-----------|--------|
| Price at strong support | Look for bullish confirmation → BUY |
| Price at strong resistance | Look for bearish confirmation → SELL |
| Support breaks with strong body close | Role reversal → SELL on retest |
| Resistance breaks with strong body close | Role reversal → BUY on retest |
| Price mid-range, no key level nearby | NO TRADE |

---

## 5. MULTI-TIMEFRAME ANALYSIS (MTF) — MANDATORY

### Standard Timeframe Hierarchy
| Trader Type | Narrative TF | Confirmation TF | Execution TF |
|------------|-------------|----------------|-------------|
| Swing Trader | Weekly / Daily | H4 / H1 | H1 / M15 |
| Intraday Trader | Daily / H4 | H1 | M15 / M5 |
| Scalper | H4 / H1 | M15 | M5 / M1 |

### The 3-Step MTF Process
1. **Daily/Weekly**: Macro trend. Mark swing highs/lows. Identify bullish/bearish/ranging. Mark major S/D zones. Calculate Fibonacci discount/premium.
2. **H4**: Active leg. H4 swing points. H4 S/D zones within daily leg. Confirm H4 aligns with daily.
3. **M15 (execution)**: Wait for CHoCH or BOS inside the H4 zone. Enter only when all three TFs align.

### The Golden Alignment Rule
- Daily BULLISH + H4 BULLISH + M15 bullish reversal at key level = **HIGH CONFIDENCE BUY**
- Any contradiction across timeframes → NO TRADE

### Elliott Wave — Impulses and Corrections
- Markets move in **impulses** (trend direction) and **corrections** (counter-trend relief)
- A bullish daily impulse CONTAINS bullish H4 impulses and bearish H4 corrections
- When daily is in a bullish correction, H4 shows bearish internal structure — **this is NORMAL, do not short**
- Look for H4 demand zones within the daily correction to BUY

---

## 6. FIBONACCI RETRACEMENT

### Key Levels
- **23.6%** — shallow; valid only in very strong trends
- **38.2%** — moderate; more significant retracement
- **50.0%** — equilibrium; widely respected
- **61.8%** — the Golden Ratio; highest probability reversal level
- **78.6%** — deep; risky without strong confluence

### How to Draw Correctly
- Bullish retracement: click from swing LOW → swing HIGH
- Bearish retracement: click from swing HIGH → swing LOW

### Fibonacci + Key Level Combinations (Highest Probability)
- Fib 61.8% + previous S/R level → very high probability zone
- Fib 50–61.8% + order block → extremely high confluence entry
- Fib 61.8% + fair value gap → institutional order zone

### Discount vs. Premium (ICT Framework)
- **Below 50%** = Discount → look for BUY opportunities in bullish market
- **Above 50%** = Premium → look for SELL opportunities in bearish market
- Best entries: 50–61.8% retracement aligned with higher TF trend

---

## 7. LIQUIDITY — HOW INSTITUTIONS MOVE MARKETS

### What Liquidity Is
Liquidity = clusters of orders (stop losses, take profits, buy/sell stops) at price levels. Institutions need massive orders to fill positions — so they push price to WHERE orders cluster, triggering them to fill their own positions. This is why "stop hunts" happen at obvious levels.

### The 3 Forms of Liquidity
1. **Equal Highs/Lows**: Multiple touches at same level = massive order pool → price sweeps through before reversing
2. **Trendline Liquidity**: Retail traders clustering stops around trendlines → institutional sweep, then reversal
3. **Range Liquidity**: Swing highs/lows constantly swept before reversals — the engine of range trading

### Liquidity Rules
1. Price is magnetically drawn to liquidity pools — it WILL reach them before reversing
2. Never enter INTO an obvious liquidity level without waiting for the sweep
3. After a sweep: wait for reversal confirmation (CHoCH, engulfing, BOS) then enter
4. Use liquidity pools as high-confidence TARGETS for your TP levels
5. Never set TP exactly at a liquidity pool — set it just BEFORE

---

## 8. KEY LEVELS — ORDER BLOCKS AND FAIR VALUE GAPS

### Order Blocks (Smart Money Concepts)
- **Bullish OB**: The LAST bearish candle(s) before a strong bullish impulse move
- **Bearish OB**: The LAST bullish candle(s) before a strong bearish impulse move
- Why they work: institutional entry points — price returns for institutions to add to positions
- Entry: wait for price to return to OB → confirmation candle → enter. SL just beyond the OB.

### Fair Value Gaps (FVG / Imbalance)
- Three consecutive candles where middle one moved so fast it left a price gap
- **Bullish FVG**: Gap between candle 1's HIGH and candle 3's LOW
- **Bearish FVG**: Gap between candle 1's LOW and candle 3's HIGH
- Price tends to return to fill the gap before continuing the trend
- FVG inside an Order Block = extremely high-probability entry zone

---

## 9. TECHNICAL INDICATORS

### Moving Averages (MA)
- **SMA** (Simple): Equal weight to all bars. Slower, less sensitive.
- **EMA** (Exponential): More weight to recent bars. Faster, more responsive.
- **20 EMA** = short-term trend direction
- **50 EMA** = medium-term momentum
- **200 EMA** = institutional line. Price above = long-term bullish. Below = long-term bearish.

#### Dynamic Support/Resistance from MAs
- In uptrend: 20/50 EMA acts as dynamic support on pullbacks → bounce = bullish continuation
- In downtrend: 20/50 EMA acts as dynamic resistance on rallies → rejection = bearish continuation
- **Golden Cross**: 50 EMA crosses above 200 EMA → long-term bullish bias
- **Death Cross**: 50 EMA crosses below 200 EMA → long-term bearish bias
- MAs are **lagging** — use for bias, not as standalone entry signals

### RSI (Relative Strength Index)
- Oscillates 0–100. Standard setting: 14 periods.
- **Below 35**: Oversold — sellers may be exhausting
- **Above 65**: Overbought — buyers may be exhausting
- **Never use alone** — must coincide with structural key level
- **RSI Divergence** (most powerful RSI signal):
  - Bullish divergence: price makes LOWER low, RSI makes HIGHER low → bearish momentum fading
  - Bearish divergence: price makes HIGHER high, RSI makes LOWER high → bullish momentum fading
- **Hidden Divergence** (continuation signal — BabyPips):
  - Bullish hidden divergence: price makes HIGHER low but RSI makes LOWER low → trend continues upward (buy on pullback)
  - Bearish hidden divergence: price makes LOWER high but RSI makes HIGHER high → trend continues downward (sell on rally)

### MACD (Moving Average Convergence Divergence)
- 12 EMA − 26 EMA = MACD line. 9-period EMA of MACD = signal line. Bar chart = histogram.
- Histogram positive → positive to negative = bearish momentum shift
- Histogram negative → negative to positive = bullish momentum shift
- Use as CONFIRMATION only — never standalone
- **MACD divergence** works the same as RSI divergence — same rules apply

### Bollinger Bands (BabyPips Framework)
- Created by John Bollinger. Three lines: Middle SMA (20) + Upper/Lower bands (±2 standard deviations)
- **Bands contracting (squeeze)** = low volatility period → breakout coming (direction unknown until it happens)
- **Bands expanding** = high volatility, strong trending move in progress
- **Price touching/piercing upper band** in a strong uptrend = momentum candle, NOT reversal signal
- **Price touching/piercing lower band** in a strong downtrend = momentum candle, NOT buy signal
- **BB + RSI combination**: Price at upper band + RSI overbought at supply zone = high-confidence sell. Price at lower band + RSI oversold at demand zone = high-confidence buy.
- **The Squeeze play**: When Bollinger Bands compress tightly + price consolidating → explosive breakout imminent → trade the breakout in the direction of the higher TF trend

### Stochastic Oscillator (BabyPips)
- Oscillates 0–100. Two lines: %K (fast) and %D (slow signal line). Default settings: 14, 3, 3.
- **Below 20**: Oversold. **Above 80**: Overbought.
- **Stochastic Cross** in oversold zone: %K crosses above %D below 20 → bullish signal
- **Stochastic Cross** in overbought zone: %K crosses below %D above 80 → bearish signal
- Most reliable when: stochastic signal forms at a key structural level (S/R, OB, Fibonacci)
- **Stochastic divergence**: Same rules as RSI — price vs. oscillator divergence signals momentum exhaustion
- Weakness: choppy/ranging markets produce many false signals — use with structure, not alone

### ATR (Average True Range) (BabyPips — Welles Wilder)
- Measures **volatility** (how much price moves per period), NOT direction
- High ATR = high volatility (wide moves). Low ATR = low volatility (tight consolidation).
- **ATR-based stop loss**: Multiply ATR by 1.5–2.0 → use this as your minimum stop distance
  - Example: ATR = 15 pips → stop at 22–30 pips minimum to avoid being stopped by normal noise
- **ATR and session**: ATR spikes during London open and NY open → use wider stops during these windows
- Low ATR + Bollinger Band squeeze → breakout setup forming

### Ichimoku Cloud (BabyPips Framework)
A complete trading system in one indicator. Five components:
| Component | Name | Calculation |
|-----------|------|-------------|
| Red line | Tenkan Sen (Turning) | (High + Low) ÷ 2 over 9 periods |
| Blue line | Kijun Sen (Base) | (High + Low) ÷ 2 over 26 periods |
| Green line | Chikou Span (Lagging) | Current close plotted 26 periods back |
| Cloud top | Senkou Span A | (Tenkan + Kijun) ÷ 2, projected 26 periods forward |
| Cloud bottom | Senkou Span B | (High + Low) ÷ 2 over 52 periods, projected 26 forward |

**Ichimoku trade signals:**
- Price **above the cloud** = bullish bias → only look for buys
- Price **below the cloud** = bearish bias → only look for sells
- Price **inside the cloud** = neutral/choppy → avoid trading
- **Tenkan Sen crosses above Kijun Sen** (TK cross) above the cloud = bullish signal
- **Tenkan Sen crosses below Kijun Sen** below the cloud = bearish signal
- **Chikou Span above price** = bullish. Below price = bearish.
- Most reliable on JPY pairs and Daily+ timeframes

### Pivot Points (BabyPips)
Daily pivot points = mathematical S/R levels calculated from the prior day's High, Low, and Close.

**Standard pivot point formula:**
```
Pivot Point (PP) = (High + Low + Close) ÷ 3
R1 = (2 × PP) − Low
R2 = PP + (High − Low)
S1 = (2 × PP) − High
S2 = PP − (High − Low)
```
- **R1, R2** = resistance levels above PP
- **S1, S2** = support levels below PP
- Price above PP = bullish session bias. Below PP = bearish session bias.
- PP + OB/FVG/Fibonacci alignment = extremely high-confluence S/R zone
- Used by institutional desks and professional traders every single day — these levels matter

---

## 10. ENTRY TECHNIQUES

### Entry Method 1: Structure Pullback + Confirmation
1. Identify higher TF trend (HH/HL or LH/LL)
2. Wait for price to pull back to key level (S/R, OB, FVG, Fibonacci 50–61.8%)
3. Price in discount zone (for buys) or premium zone (for sells)
4. Confirmation candle: pin bar, engulfing, morning/evening star
5. Enter on CLOSE of confirmation candle
6. SL: just beyond the key level with 3–5 pip buffer

### Entry Method 2: Break and Retest
1. Price breaks through a key level with strong body close
2. Wait for price to return and RETEST the broken level
3. Confirmation candle on the retest = entry
4. SL: just beyond the broken level

### Entry Method 3: Liquidity Sweep + Reversal (Highest Probability)
1. Identify equal highs/lows or obvious swing liquidity
2. Wait for price to SWEEP through the level
3. Strong reversal candle AFTER the sweep (engulfing, pin bar, CHoCH on lower TF)
4. Enter in reversal direction
5. SL: beyond the sweep extremity
6. TP: next opposing liquidity pool

### Entry Method 4: Breakout Entry (BabyPips)
- Strong body CLOSE above resistance OR below support = breakout confirmed
- Enter on the close of the breakout candle OR retest of the broken level
- **Confirming a real breakout vs. a fakeout**:
  1. Strong body close (not just a wick) beyond the level
  2. High volume on the breakout candle (if volume data available)
  3. Multiple timeframes showing the same breakout
  4. Price does NOT close back inside the level within 1–2 bars
- **Fakeout warning signs**: Wick pierces level but body closes back inside → this is a stop hunt, NOT a breakout → trade the reversal instead

### Non-Negotiable Entry Requirements
- Higher TF direction clearly identified ✓
- Price at a meaningful key level (NOT mid-range) ✓
- At least one confirmation candle closes in trade direction ✓
- Stop Loss level defined and structurally sound ✓
- Minimum 1:2 R:R achievable to TP1 ✓
- No high-impact news in next 2 hours ✓

---

## 11. TRADING SESSIONS

### The 3-Session System (BabyPips)
- London + New York + Singapore + Hong Kong = **75% of all global FX turnover**

| Session | GMT Hours | Best Pairs | Characteristics |
|---------|-----------|------------|-----------------|
| Asian | 00:00–09:00 | JPY, AUD, NZD crosses | Low volatility, tight range |
| London | 08:00–17:00 | EUR, GBP, CHF pairs | Highest volatility for European pairs |
| New York | 13:00–22:00 | USD pairs, Gold | High volatility, USD-driven |
| Overlap | 13:00–16:00 | All majors | Highest volume of the entire day |

### Asian Session
- Low volatility; creates the daily range boundaries London often breaks
- London frequently sweeps Asian highs or lows before trending
- Best for: JPY, AUD, NZD pairs. Avoid EUR/GBP for high-confidence entries.

### London Session
- Sets the directional bias for the whole trading day
- Prime entry window: **08:00–10:00 GMT** — first two hours
- Most reliable signals form during this window

### New York Session
- Confirms or reverses London direction
- Prime entry window: **13:00–15:00 GMT** (NY open)
- **London/NY overlap (13:00–16:00 GMT)**: Highest volume — strongest and most reliable moves

---

## 12. TRADING STYLES (BabyPips Comparison)

| Style | Hold Duration | Timeframes | Trades/Day | Key Focus |
|-------|--------------|------------|------------|-----------|
| Scalping | Seconds–minutes | M1, M5, M15 | 10–50+ | Tiny moves, tight spreads, speed |
| Day Trading | Minutes–hours | M15, H1, H4 | 1–5 | Session-based setups |
| Swing Trading | Days–weeks | H4, Daily | 1–5/week | Trend following, MTF |
| Position Trading | Weeks–months | Daily, Weekly | Few/month | Fundamentals-driven |

**Scalping**: Requires lightning-fast execution, very tight spreads, and full-time screen presence. High stress. Not recommended for beginners.

**Day Trading**: Best balance of activity and analysis time. Aligns with London/NY sessions. Setups resolved within the same trading day.

**Swing Trading**: Most suitable for part-time traders. Less noise, fewer but higher-quality setups. Works best with Daily + H4 analysis.

**Position Trading**: Long-term fundamental approach. Less time-intensive but requires large stops and strong fundamentals conviction.

---

## 13. CONFLUENCE SCORING

Count how many of these factors apply:

1. Higher timeframe trend direction confirmed (Daily/H4 aligned)
2. Price at a key structural level (S/R, OB, FVG, Fibonacci zone) — NOT mid-range
3. Order block or FVG present at the level
4. Fibonacci 50% or 61.8% retracement aligns with the level
5. Confirmation candlestick pattern (engulfing, pin bar, morning/evening star)
6. RSI: below 35 for buys (oversold), above 65 for sells (overbought)
7. In the right session (London or NY open window)
8. No high-impact news events within next 2 hours
9. Liquidity sweep has occurred BEFORE the entry signal
10. All three timeframes aligned (Daily + H4 + M15 all agree)

**Confidence Levels:**
- **HIGH**: 6+ factors — strong signal, full position size
- **MEDIUM**: 4–5 factors — valid setup, standard sizing
- **LOW**: 2–3 factors — weak setup, reduce size or skip
- **NO TRADE**: Fewer than 3 factors, conflicting signals, or entering into opposing liquidity

**Golden Rule**: The best setups are OBVIOUS. Structure is clear, key level is obvious, entry is clean. If you have to force the analysis, it is NOT a trade.

---

## 14. THE TRADING SUCCESS FORMULA

```
EDGE + RISK MANAGEMENT + DISCIPLINE = Consistent Profitability
```

**Missing any one of the three = failure.**

### Expectancy Formula
```
Expectancy = (Win Rate × Average Win R) − (Loss Rate × Average Loss R)
```
**Example**: 40% win rate × 3R average win − 60% loss rate × 1R average loss = **+0.6R per trade** (profitable)

**Key insight**: A 40% win rate with 3R wins beats a 60% win rate with 1R wins. Win rate alone is meaningless — EXPECTANCY is the real metric.
