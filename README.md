This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Content checks

Run `npm run build` and then `npm run audit:content` with Node 22.13 or later.
The check reads the seven compiled pages, checks each visible timeline layout
separately and protects the image paths used by the social schedule through
April 29, 2027. Run `npm run audit:content -- --live` to check the public files
on main. Refresh the path list and end date with the next schedule.
Run `node --experimental-strip-types --test test/*.test.mjs` for the calendar,
journal and contact form. Mail delivery is mocked.

### Workplace film

Once the full NVIDIA film has been published on the charity's YouTube channel
and cleared for sharing, add its privacy-enhanced embed address, verified length
and approved poster to VIDEOS in src/app/events/page.tsx. Link that entry from
EmployerMatch in src/components/giving-tools.tsx and check the click-to-play
poster on a phone. Keep the full video out of the repository.
