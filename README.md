# TERRA-GEN v5

TERRA-GEN v5 — AI engine connecting premium leads to contractors. This repository is a starter scaffold:
- Vite + React + TypeScript
- Tailwind CSS
- PWA service-worker stub
- Capacitor helpers (for web → native wrapper)
- React Native guidance (for advanced native features)
- GitHub Actions (CI + Pages deploy)
- Stripe serverless example and instructions (README section)
- Apache-2.0 license (placeholder — replace with full text)

Quick start:
1. Install dependencies:
   - npm install
2. Run dev server:
   - npm run dev
3. Build:
   - npm run build
4. Test:
   - npm run test

Create repo and push (example using gh CLI):
1. git init
2. git add .
3. git commit -m "Initial commit — TerraGen v5 scaffold"
4. gh repo create phoenixvazquez-glitch/terra-gen-v5 --public --source=. --remote=origin --push

Secrets you will add to GitHub (Actions -> Secrets):
- STRIPE_SECRET_KEY
- STRIPE_PUBLISHABLE_KEY
- STRIPE_WEBHOOK_SECRET
- STRIPE_CONNECT_CLIENT_ID
- ANDROID_KEYSTORE_BASE64
- ANDROID_KEYSTORE_PASSWORD
- ANDROID_KEY_ALIAS
- ANDROID_KEY_PASSWORD
- APP_STORE_CONNECT_ISSUER_ID
- APP_STORE_CONNECT_KEY_ID
- APP_STORE_PRIVATE_KEY

Stripe & Payout notes:
- Use Stripe Connect (Express recommended) for contractor payouts.
- Implement server endpoints to create Checkout sessions and handle webhooks server-side.
- Do not expose secret keys in the client.

Mobile build notes:
- Capacitor: quick wrapper. Run:
  - npm run build
  - npx cap add android
  - npx cap open android
- React Native: use the react-native directory guide (react-native/README.md) included for next steps.

Legal & Compliance:
- This code contains a presentational UI and placeholder logic. You must provide Terms of Service, Privacy Policy, and review local regulations (telecom, payments, tokens).
- If issuing tokens (TERRA-COIN), consult legal counsel re securities, AML/KYC.

See .github/workflows for CI & deployment workflows.

