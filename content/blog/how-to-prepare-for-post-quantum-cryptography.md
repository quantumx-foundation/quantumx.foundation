---
title: 'How to Prepare for Post-Quantum Cryptography Now'
description: 'The deadlines are set and the standards are final. A practical order of work for moving to post-quantum cryptography, starting with one command you can run today.'
date: '2026-12-22'
author: quantumx
cover: '/images/blog/how-to-prepare-for-post-quantum-cryptography.webp'
tags:
  - Post-Quantum Cryptography
  - Security
---

On December 2, the US National Security Agency [told the operators and vendors of national security systems](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html) to speed up their move to post-quantum cryptography. Two days later, Google Cloud published [its own advice for enterprises](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now).

Neither says encryption is about to collapse. A joint statement from US agencies said recent advances do not pose an immediate and widespread threat. The message is that the work is long, the tools are ready, and the time to begin is now.

So where do you start? Here is the order we would work in, whichever cloud you use.

## The dates to plan around

NIST published the final version of its transition plan, [IR 8547](https://csrc.nist.gov/pubs/ir/8547/final), in October 2026. The dates that matter most:

- **End of 2030:** the most sensitive US federal systems must use post-quantum key establishment. After this, NIST deprecates RSA, ECDSA, EdDSA and Diffie-Hellman.
- **End of 2031:** those same federal systems must use post-quantum digital signatures.
- **After 2035:** NIST standards no longer allow the older algorithms at all.

These rules bind US federal agencies, not every company. But they shape what vendors build and what customers ask for. Google has set itself [a tighter target of 2029](https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/).

## Two problems, two clocks

**Encryption is exposed today.** An attacker can record your traffic now and decrypt it once a capable quantum computer exists. If your data must stay secret for ten years, those ten years have already started.

**Signatures are exposed later.** Nobody can forge a signature retroactively to break into last year's login. But signatures sit in certificates, firmware and identity systems, which take far longer to replace.

That gives you a simple rule: fix key exchange first, and start planning signatures at the same time.

## 1. Check what you already have

Hybrid key exchange combines a classical algorithm (X25519) with a post-quantum one (ML-KEM-768). The connection stays safe as long as either one holds. You may already be using it.

With OpenSSL 3.5 or newer, test any site you run:

```bash
openssl s_client -connect example.com:443 -tls1_3 -groups X25519MLKEM768 </dev/null
```

If the output includes `Negotiated TLS1.3 group: X25519MLKEM768`, that endpoint supports it. If the handshake fails, you have found your first task.

## 2. Build an inventory

You cannot replace cryptography you don't know about. List where it lives, and for each entry record four things:

1. The algorithm and key size
2. What it protects, and how long that must stay secret
3. Who owns it
4. Whether you can change it yourself or depend on a vendor

This list is often called a cryptographic bill of materials, or CBOM. Scanners help, but they miss hard-coded keys, old appliances and partner connections. Ask people too.

Don't wait for a perfect list. Sort by how long the data must stay secret and begin at the top.

## 3. Protect data in transit

This is the biggest gain for the least work. Move public endpoints to TLS 1.3 and turn on hybrid key exchange. Clients that don't support it can fall back to classical key exchange, provided you leave that enabled.

If you use a managed load balancer or CDN, part of this may be done. Google Cloud, for example, has [enabled it by default](https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls) on supported load balancers since October 2026. That covers only the connection from the client to the load balancer. Traffic to your backends, between services and over VPNs needs its own check.

## 4. Make algorithms easy to swap

The post-quantum algorithms are newer than the ones they replace, and some may need to change again. Build so that a swap is a configuration change, not a rewrite:

- Call cryptography through one shared library or service, not from scattered code
- Store an algorithm identifier with every key, signature and ciphertext
- Rotate keys on a schedule, so rotation is routine before you need it

This is cryptographic agility, and it's the problem [QuantumX ACE](/projects/qxace/) is built around.

## 5. Test signatures early

Post-quantum signatures are much larger. An ECDSA P-256 signature is 64 bytes. An ML-DSA-65 signature is 3,309. That can break fixed-size database fields, packet limits and small devices.

Try ML-DSA in a test environment now. Begin with whatever is hardest to update later, such as firmware signing and root certificates on hardware that will be in the field for a decade.

## 6. Ask your vendors

Much of your cryptography belongs to someone else. Put three questions to every important supplier:

1. Which of your products support ML-KEM and ML-DSA today?
2. What is your date for the rest?
3. Will our current hardware get there through an update, or does it need replacing?

Then add the answers to your renewal and purchasing criteria. A device bought this year may still be running in 2035.

## What a real roadmap looks like

Google Cloud's public roadmap is a useful model. We have redrawn it as a grid.

![Google Cloud's post-quantum roadmap as a grid of years and four workstreams. Store now, decrypt later work targets completion in 2027, from ALTS and API endpoints to client libraries, VPN and service mesh. Integrity and signatures work targets 2028, ending with confidential computing and Cloud IAM. Foundations covers KMS, cryptographic libraries and Cloud HSM. Infrastructure covers Caliptra 2.1, OpenTitan and TPM 2.0 v185. Google's own migration target is 2029.](/images/blog/google-cloud-post-quantum-roadmap.webp)

Notice the order. Libraries and key management come first, because everything else depends on them. Protection against stored traffic is due in 2027. Signatures and identity follow in 2028. Even at Google's scale, it is a sequence and not a single switch.

## Your first 30 days

- **Week 1:** name one person who owns the migration
- **Week 2:** run the TLS test on every public endpoint
- **Week 3:** list your ten most sensitive systems and how long their data must stay secret
- **Week 4:** send the three questions to your top vendors

The first step matters more than it looks. As we have argued before, [governance breaks before algorithms do](/blog/what-breaks-first-during-a-post-quantum-migration/). For the bigger picture, read [Designing for a Quantum-Safe World](/blog/designing-for-a-quantum-safe-world/).
