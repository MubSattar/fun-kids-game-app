#!/bin/bash

echo "🎯 KiddoQuest - Quick Deploy Script"
echo "===================================="
echo ""

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "📦 Building the app..."
    npm run build
fi

echo ""
echo "✅ Build complete!"
echo ""
echo "🚀 Choose your deployment method:"
echo ""
echo "1. Vercel (Recommended - FREE)"
echo "   → Go to: https://vercel.com"
echo "   → Click 'Sign Up' or 'Login'"
echo "   → Click 'Add New Project'"
echo "   → Drag and drop this folder OR connect GitHub"
echo "   → Click 'Deploy'"
echo ""
echo "2. Netlify (Also FREE)"
echo "   → Go to: https://app.netlify.com/drop"
echo "   → Drag and drop the 'dist' folder"
echo "   → Done!"
echo ""
echo "3. Deploy with Vercel CLI (if logged in)"
read -p "   → Press Enter to deploy with Vercel CLI, or Ctrl+C to cancel..."
npx vercel --prod

echo ""
echo "✨ Your app is now live!"
