
# How to Deploy EliteXNeat

Your application is a Static React App which makes it very easy and free to host on **Netlify**.

## Prerequisites
- A GitHub account.
- The project pushed to a GitHub repository.

## Steps to Deploy on Netlify

1. **Push your code to GitHub**
   - If you haven't already:
     ```bash
     git init
     git add .
     git commit -m "Initial commit of EliteXNeat Replica"
     # Create a new repo on GitHub.com and copy the push commands
     git remote add origin <your-repo-url>
     git push -u origin main
     ```

2. **Connect to Netlify**
   - Go to [Netlify.com](https://www.netlify.com/) and Sign Up/Login.
   - Click **"Add new site"** > **"Import an existing project"**.
   - Select **GitHub**.
   - Authorize Netlify and choose your `eliteXneat` repository.

3. **Configure Build Settings**
   - Netlify should auto-detect the settings, but verify them:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click **Deploy site**.

4. **That's it!**
   - Netlify will build your site and give you a public URL (e.g., `https://elitexneat-replica.netlify.app`).
   - You can change this domain in "Site settings" -> "Change site name".

## Paystack Configuration
Since we hardcoded the Paystack Public Key (`pk_live_...`) in the code, you don't need to add environment variables on Netlify for this basic setup.

However, for better security in the future, you should:
1. Replace the key in `src/components/PaystackButton.tsx` with `import.meta.env.VITE_PAYSTACK_KEY`.
2. Add `VITE_PAYSTACK_KEY` in Netlify's **Site configuration** > **Environment variables**.

## Updates
Whenever you push changes to your GitHub repository, Netlify will automatically rebuild and update your live site.
