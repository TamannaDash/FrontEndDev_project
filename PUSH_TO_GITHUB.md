# Quick Git Push Commands

⚠️ **IMPORTANT**: Close this terminal and open a NEW terminal for Git to work!

## Step-by-Step Commands

After opening a NEW terminal, run these commands one by one:

### 1. Navigate to project directory
```bash
cd "C:\Users\Tamanna Dash\.gemini\antigravity\scratch\frontend-intern-assignment"
```

### 2. Initialize Git repository
```bash
git init
```

### 3. Configure Git (first time only)
```bash
git config user.name "Tamanna Dash"
git config user.email "your-github-email@example.com"
```

### 4. Add all files
```bash
git add .
```

### 5. Create first commit
```bash
git commit -m "Initial commit: Quiz application from Figma"
```

### 6. Add GitHub remote
```bash
git remote add origin https://github.com/TamannaDash/FrontEndDev_project.git
```

### 7. Push to GitHub
```bash
git branch -M main
git push -u origin main
```

## If asked for credentials:

- **Username**: TamannaDash
- **Password**: Use a Personal Access Token (not your GitHub password)
  - Get token from: https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Select "repo" scope
  - Copy the token and paste as password

## After successful push:

Visit: https://github.com/TamannaDash/FrontEndDev_project

Your code will be live on GitHub! 🎉

---

**Having issues?** Let me know the error message!
