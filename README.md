# Bahar Portfolio Website

A premium, futuristic, production-ready personal portfolio website built for Md Bahauddin Sheik Bahar (Bahar).

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```

3. **Open in Browser:**
   Go to [http://localhost:3000](http://localhost:3000).

## Project Structure
- `app/`: Next.js app directory (layout, page)
- `components/`: Modular UI components
- `data/`: `portfolio-data.ts` (source of truth for content)
- `public/`: Assets (if any)
- `tailwind.config.ts`: Tailwind CSS configuration

## Customization
- To update content, edit `data/portfolio-data.ts`.
- To update styling, edit `tailwind.config.ts` or `app/globals.css`.

## Contact Form
The contact form uses a Next.js API route to send messages via [Resend](https://resend.com).

### Setup
1. Create a [Resend](https://resend.com) account and obtain an API Key.
2. Verify your domain or use the Resend testing sandbox.
3. Configure the following Environment Variables in your Vercel project settings:
   - `RESEND_API_KEY`: Your Resend API key.
   - `CONTACT_TO_EMAIL`: The email address where you want to receive messages.

