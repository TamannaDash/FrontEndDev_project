# Git Installation & GitHub Setup Guide

## Step 1: Install Git

1. **Download Git for Windows**
   - Go to: https://git-scm.com/download/win
   - Download the 64-bit installer
   - Run the installer with default settings

2. **Verify Installation**
   - Close and reopen your terminal
   - Run: `git --version`
   - You should see something like: `git version 2.x.x`

## Step 2: Configure Git (First Time Only)

Open a new terminal and run these commands:

```bash
# Set your name (will appear in commits)
git config --global user.name "Tamanna Dash"

# Set your email (use your GitHub email)
git config --global user.email "your-email@example.com"

# Verify configuration
git config --list
```

## Step 3: Initialize Git Repository

In your project directory:

```bash
cd "C:\Users\Tamanna Dash\.gemini\antigravity\scratch\frontend-intern-assignment"

# Initialize Git
git init

# Check status
git status
```

## Step 4: Make First Commit

```bash
# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: Quiz application with Figma design"
```

## Step 5: Connect to GitHub

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/TamannaDash/FrontEndDev_project.git

# Verify remote
git remote -v
```

## Step 6: Push to GitHub

```bash
# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

### If you get authentication error:

GitHub now requires Personal Access Token (PAT) instead of password:

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name: "Quiz App"
4. Select scopes: `repo` (all checkboxes under it)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. When pushing, use the token as your password

## Troubleshooting

### "Repository already exists"
If the repo exists but is empty:
```bash
git push -f origin main
```

### "Permission denied"
Make sure you're logged into the correct GitHub account.

### "Remote already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TamannaDash/FrontEndDev_project.git
```

## Quick Reference

```bash
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull from GitHub
git pull
```

## Next Steps After Pushing

1. **Verify on GitHub**: Visit https://github.com/TamannaDash/FrontEndDev_project
2. **Deploy to Vercel**: Connect your GitHub repo to Vercel for live deployment
3. **Update README**: Add your live demo link to README.md

---

**Need help?** Ask me if you get stuck at any step!
