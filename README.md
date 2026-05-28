# Rats Killers

Rats Killers is a Solana memecoin intelligence platform focused on early detection, wallet tracking, whale activity, and KOL sentiment monitoring.

The platform monitors newly deployed Solana memecoins in real time, analyzes deployer wallets, tracks whale accumulation and sell activity, scans X for KOL mentions, and sends instant alerts to users.

## Features

### Real Time Memecoin Tracking

* Monitor newly deployed Solana memecoins
* Fetch token data from Pump.fun API
* Display tokens in a live floating bubble heatmap
* Bubble size and color reflect token performance and activity

### Wallet Intelligence

* Track deployer wallets
* Label trusted developer wallets
* Monitor wallet history and previous launches
* Detect suspicious deployer patterns

### Whale Tracking

* Monitor known whale wallets
* Detect accumulation and distribution
* Send alerts when whales buy or sell heavily
* Track whale wallet profitability

### KOL Monitoring

* Scan X every 5 seconds using X API
* Detect mentions from crypto KOLs
* Track engagement and trending velocity
* Send alerts when major KOLs mention a token

### Smart Risk Analysis

Users can input any Solana token wallet address and receive:

* Rug risk score
* Liquidity analysis
* Holder concentration analysis
* Whale activity analysis
* Deployer trust score
* Social sentiment analysis
* Potential moon score

### Email Alert System

* Users can subscribe using email
* Verification code sent before activation
* Email stored securely in database
* Alert notifications for:

  * Trusted deployer launches
  * Whale accumulation
  * KOL mentions
  * Rapid momentum spikes

### Solana DEX Integrations

Integrate major Solana DEXs:

* Raydium
* Jupiter
* Orca
* Pump.fun
* Meteora
* Phoenix

## Tech Stack

### Frontend

* Next.js
* React
* Tailwind CSS
* Framer Motion
* Recharts or D3.js for bubble visualization

### Backend

* Node.js
* Express.js
* WebSocket server for live updates

### Database

* PostgreSQL
* Prisma ORM
* Redis for caching and queue handling

### APIs

* Solscan API
* Pump.fun API
* X API
* DexScreener API
* Helius API

### Infrastructure

* Replit deployment
* GitHub integration
* Environment variables with .env
* Secure API key management

## Security

* All API keys stored in .env
* .env added to .gitignore
* Rate limiting enabled
* Email verification required
* Input validation and sanitization
* Secure wallet tracking architecture

## Future Plans

* Telegram alerts
* Discord bot integration
* AI risk scoring
* Copy trading signals
* Multi chain support
* Mobile app
* Premium analytics dashboard

## Project Goal

Rats Killers helps traders identify strong memecoin opportunities early while reducing exposure to rugs, fake hype, and manipulated launches.