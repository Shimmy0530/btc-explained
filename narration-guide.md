# Bitcoin Explainer — Presenter Narration Guide

Each scene is 60 seconds. Bullet points are talking points, not a script. Adapt freely.

---

## Scene 01 — What Is Bitcoin? (0:00–1:00)

- Bitcoin is a digital payment system that operates without a central bank, financial institution, or government authority.
- It runs on a peer-to-peer network — thousands of computers around the world, each holding an identical copy of the same transaction record.
- There is no headquarters, no CEO, no single server. If you shut down any one node, the network continues operating through all the others.
- That record — the blockchain — is public. Anyone can read it. No account required.
- Bitcoin is not stored "somewhere." It exists as entries in this shared ledger, replicated across every participating computer.

---

## Scene 02 — Wallets and Keys (1:00–2:00)

- The word "wallet" is misleading. A Bitcoin wallet does not hold Bitcoin the way a physical wallet holds cash.
- What a wallet holds are cryptographic keys — specifically, a private key.
- Think of the private key as a password to a safe that only you know. Anyone with that key can move the funds — regardless of who they are.
- The public address is like a P.O. box number. You can share it freely. Anyone can send funds to it. But only the private key can authorize funds to leave.
- If someone seizes a device and recovers the private key, they have full control of those funds. If the key is lost, the funds are inaccessible forever.
- Important distinction: the Bitcoin itself stays on the network. The wallet just holds the credential to access it.

---

## Scene 03 — Creating a Transaction (2:00–3:00)

- When someone wants to send Bitcoin, they create a transaction: a digital instruction that says "move X amount from this address to that address."
- That instruction is signed using the sender's private key. This signature is cryptographically unique — it proves the instruction came from the key holder, without revealing the key itself.
- The signature cannot be forged. It can be verified by anyone on the network using the corresponding public address.
- Notice what the transaction does NOT contain: no name, no account number, no social security number, no IP address embedded in the transaction data itself.
- The transaction identifies addresses — not people. That distinction matters for attribution.

---

## Scene 04 — Broadcast and Verification (3:00–4:00)

- Once signed, the transaction is broadcast to the network — shared simultaneously with every connected node.
- Each node independently checks two things: Is the signature valid? Does the sender actually have enough funds?
- If both checks pass, the node accepts the transaction as legitimate and passes it along. If either check fails, the transaction is rejected immediately.
- Valid transactions enter what's called the mempool — a waiting area of verified-but-not-yet-recorded transactions.
- No single node approves or rejects a transaction. The entire network reaches consensus independently.

---

## Scene 05 — The Blockchain (4:00–5:00)

- Periodically, a validator node collects pending transactions from the mempool and assembles them into a block.
- Each block contains a batch of transactions, a timestamp, and a reference to the block before it — creating the chain.
- Sealing a block requires solving a computational puzzle. This process is called mining. The first node to solve it broadcasts the sealed block to the network.
- Note: in some newer Bitcoin systems, validation works differently — but the core result is the same. A sealed block is added to the chain.
- Once recorded, the transaction is visible to everyone on the network. Block number, timestamp, sending address, receiving address, amount — all public. Permanently.
- This is the public ledger. It cannot be edited. It can only be extended.

---

## Scene 06 — Confirmations (5:00–6:00)

- When a transaction is recorded in a block, it has one confirmation. Each block added after that is an additional confirmation.
- Why do confirmations matter? Because altering a confirmed transaction would require re-computing not just that block, but every block after it — simultaneously — faster than the entire global network is adding new blocks. This is computationally infeasible.
- By convention, six confirmations — roughly 60 minutes — is widely considered final for most transactions. Large exchanges and merchants may require more.
- Transactions with zero or one confirmation are still pending and could theoretically be reversed under very specific conditions. Six is the practical threshold for irreversibility.
- Once confirmed, the record stands. There is no dispute resolution process, no chargeback mechanism, no customer service line.

---

## Scene 07 — The Investigative View (6:00–7:00)

- Here is what an investigator actually sees when examining Bitcoin activity: a graph of addresses and transaction flows.
- Each node is an address. Each arrow is a transaction. The amounts, block numbers, and timestamps are all visible in the public record.
- One powerful investigative technique is clustering: identifying multiple addresses likely controlled by the same person based on how they're used together in transactions.
- Blockchain analytics companies — Chainalysis, Elliptic, CipherTrace — specialize in this work and provide tools law enforcement can access through existing agreements.
- Note the flag on the exchange address. When funds pass through a regulated exchange, that exchange is required to collect identity information. A subpoena or court order can bridge the gap between an address and a real person.
- What the blockchain alone cannot tell you: who controls a given address. That requires corroboration — a device seizure, an exchange record, a cooperating witness, IP logs.
- The blockchain is the trail. Legal process is what turns addresses into people.

---

## Scene 08 — Key Takeaways (7:00–8:00)

- Transactions are public and permanent. Every transaction is visible to anyone, forever, with no way to delete or modify it.
- Addresses are pseudonymous, not anonymous. There are no names on the blockchain — but the activity is fully visible and traceable.
- Flows can be traced and clusters can be identified. Funds can be followed across addresses, and related addresses can often be grouped by ownership.
- Attribution requires corroboration. The blockchain tells you what happened and where the funds went. Identifying who was behind an address requires additional evidence through legal process.
- Bitcoin is not the untraceable currency of crime movies. It is a permanent, public, auditable record — one that often preserves evidence better than a bank wire.
- The question for investigators is not whether Bitcoin can be traced. It's whether attribution can be established through corroborating evidence.
