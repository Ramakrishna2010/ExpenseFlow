# ExpenseFlow Deployment Guide

This guide covers deploying your ExpenseFlow application to various hosting platforms.

## Prerequisites

- Your ExpenseFlow application is working locally
- Supabase project is configured and working
- Environment variables are set up

## Option 1: Vercel (Recommended - Free)

Vercel is the easiest and most suitable platform for React applications.

### Setup Steps

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Deploy via GitHub** (Recommended):
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your ExpenseFlow repository
   - Vercel will automatically detect it's a React app

3. **Configure Environment Variables**:
   - In your Vercel project dashboard, go to **Settings** → **Environment Variables**
   - Add:
     - `REACT_APP_SUPABASE_URL`: Your Supabase project URL
     - `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anon key

4. **Deploy**:
   - Vercel will automatically deploy on every push to your main branch
   - You'll get a URL like: `https://your-project.vercel.app`

### Custom Domain (Optional)
- In Vercel dashboard, go to **Settings** → **Domains**
- Add your custom domain
- Follow the DNS configuration instructions

## Option 2: Netlify (Free)

Netlify is another excellent free hosting option.

### Setup Steps

1. **Deploy via GitHub**:
   - Push your code to GitHub
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "New site from Git"
   - Choose your repository

2. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `build`
   - Node version: `16` (or your preferred version)

3. **Environment Variables**:
   - Go to **Site settings** → **Environment variables**
   - Add your Supabase credentials

4. **Deploy**:
   - Netlify will build and deploy automatically
   - You'll get a URL like: `https://random-name.netlify.app`

## Option 3: GitHub Pages (Free)

GitHub Pages is completely free but requires some additional setup.

### Setup Steps

1. **Install gh-pages**:
```bash
npm install --save-dev gh-pages
```

2. **Update package.json**:
```json
{
  "homepage": "https://yourusername.github.io/expenseflow",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

3. **Deploy**:
```bash
npm run deploy
```

4. **Configure GitHub Pages**:
   - Go to your repository settings
   - Scroll to "GitHub Pages" section
   - Select "gh-pages" branch as source

## Option 4: Render (Free)

Render offers a generous free tier with automatic deployments.

### Setup Steps

1. **Push to GitHub** and go to [render.com](https://render.com)

2. **Create New Static Site**:
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Environment Variables**:
   - Add your Supabase credentials in the dashboard

4. **Deploy**:
   - Render will automatically build and deploy

## Environment Variables for Production

Make sure to set these in your hosting platform:

```env
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

## Supabase Production Configuration

1. **Update Site URL**:
   - Go to Supabase dashboard → **Authentication** → **Settings**
   - Add your production domain to Site URL
   - Add your production domain to Redirect URLs

2. **Enable Row Level Security** (if not already enabled):
   - Verify RLS policies are working in production

## Testing Your Deployment

1. **Check Authentication**:
   - Try signing up with a new account
   - Verify login/logout works
   - Test password reset if enabled

2. **Test Core Features**:
   - Add expenses
   - Create categories
   - View analytics
   - Check mobile responsiveness

3. **Performance Check**:
   - Use browser dev tools to check loading times
   - Verify images and assets are loading
   - Check for any console errors

## Monitoring and Maintenance

1. **Set up monitoring**:
   - Vercel/Netlify provide built-in analytics
   - Consider adding error tracking (Sentry, LogRocket)

2. **Regular updates**:
   - Keep dependencies updated
   - Monitor Supabase usage and limits
   - Check for security updates

3. **Backup strategy**:
   - Enable Supabase backups
   - Consider exporting data periodically

## Troubleshooting Common Issues

### Build Failures
- Check Node.js version compatibility
- Verify all dependencies are in package.json
- Check for syntax errors in your code

### Environment Variables
- Ensure variables are set correctly in hosting platform
- Check that variable names match exactly
- Restart deployment after adding variables

### CORS Issues
- Verify Supabase Site URL includes your production domain
- Check that Redirect URLs are configured correctly

### Performance Issues
- Optimize images and assets
- Enable compression in hosting platform
- Consider using CDN for static assets

## Cost Considerations

### Free Tiers
- **Vercel**: 100GB bandwidth/month, 100 serverless functions/day
- **Netlify**: 100GB bandwidth/month, 125K function calls/month
- **GitHub Pages**: Completely free, no bandwidth limits
- **Render**: 750 hours/month, spins down after inactivity

### Paid Upgrades
- **Vercel Pro**: $20/month for unlimited bandwidth
- **Netlify Pro**: $19/month for unlimited bandwidth
- **Render**: $7/month for always-on static sites

## Security Best Practices

1. **Environment Variables**: Never expose API keys in client code
2. **HTTPS**: All hosting platforms provide HTTPS by default
3. **CORS**: Configure Supabase to only allow your domains
4. **Authentication**: Use Supabase RLS policies for data security

## Next Steps After Deployment

1. **Set up custom domain** (optional but recommended)
2. **Configure monitoring and alerts**
3. **Set up automated testing**
4. **Plan for scaling** if needed
5. **Document your deployment process**

---

**Recommendation**: Start with Vercel for the easiest deployment experience and best performance. It's specifically designed for React applications and provides excellent developer experience.