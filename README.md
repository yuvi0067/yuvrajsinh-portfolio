# 🎯 Yuvraj - IT Project Manager Resume Website

A stunning, interactive, and fully responsive resume website designed specifically for IT Project Managers with a focus on AI/PM exploration. Built with modern web technologies and professional animations.

## ✨ Features

### Design & UX
- **Professional Color Scheme**: Deep blues (#0052cc) with tech accents (cyan #00d4ff) and orange highlights (#ff6b35)
- **Smooth Animations**: 20+ custom animations including fade-ins, slides, bounces, and floating elements
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Dark Mode Theme**: Easy on the eyes with premium aesthetic appeal

### Interactive Elements
- 📱 Mobile-responsive navigation with hamburger menu
- ✨ Smooth scroll behavior throughout the site
- 🎨 Hover effects and smooth transitions on all elements
- 📊 Animated statistics counters
- 🎬 Parallax scrolling effects
- 💫 Active navigation tracking as user scrolls

### Sections
1. **Hero Section**: Welcome banner with floating 3D cube animations
2. **About Section**: Professional summary with impressive statistics
3. **Experience Section**: Timeline-based career progression
4. **Projects Section**: Showcase of key projects with tags
5. **AI & PM Section**: Dedicated showcase for AI learning and PM exploration
6. **Skills Section**: Organized skill categories with interactive tags
7. **Contact Section**: Easy contact information and social links

## 🚀 Quick Start

### Running the Website
1. Open `index.html` in your web browser
2. That's it! The website is ready to view

### Or use a local server (Recommended for better performance):

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Then visit http://localhost:8000
```

**Using Node.js (http-server):**
```bash
npm install -g http-server
http-server
# Then visit http://localhost:8080
```

## 📝 Customization Guide

### 1. **Personal Information**

Edit `index.html` and find these sections:

#### Hero Section
```html
<h1 class="hero-title">
    <span class="word">Strategic</span>
    <span class="word">Project</span>
    <span class="word">Leadership</span>
</h1>
<p class="hero-subtitle">Transforming Complex Projects into Success Stories</p>
```

#### Contact Section
```html
<p>yuvraj@email.com</p>
<p>+1 (555) 123-4567</p>
<p>United States</p>
```

### 2. **Professional Summary (About Section)**

Replace the placeholder text in the About section:
```html
<p>As an IT Project Manager with proven expertise...</p>
<p>My passion lies at the intersection...</p>
```

### 3. **Experience Timeline**

Update the timeline items with your actual work experience:
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <h3>Your Job Title</h3>
        <p class="company">Company Name | Year - Year</p>
        <ul class="achievements">
            <li>Your achievement here</li>
            <li>Another achievement</li>
        </ul>
    </div>
</div>
```

### 4. **Projects**

Customize project cards:
```html
<div class="project-card">
    <div class="project-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Your Project Title</h3>
    <p>Description of your project</p>
    <div class="project-tags">
        <span>Tag1</span>
        <span>Tag2</span>
    </div>
</div>
```

### 5. **Skills**

Update skill categories:
```html
<div class="skill-category">
    <h3>Your Skill Category</h3>
    <div class="skill-list">
        <span class="skill-tag">Skill 1</span>
        <span class="skill-tag">Skill 2</span>
    </div>
</div>
```

### 6. **Statistics**

Edit About section stats:
```html
<div class="stat-item">
    <span class="stat-number">YOUR_NUMBER</span>
    <span class="stat-label">Your Label</span>
</div>
```

### 7. **AI & PM Section**

Customize your AI learning journey:
```html
<div class="ai-card">
    <div class="ai-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Your AI Focus Area</h3>
    <p>Description of your learning</p>
    <div class="learning-badge">Currently Learning</div>
</div>
```

### 8. **Social Links**

Update social media links in the Contact section:
```html
<a href="https://linkedin.com/in/yourprofile" class="social-link" title="LinkedIn">
    <i class="fab fa-linkedin"></i>
</a>
```

## 🎨 Color Customization

Want to change colors? Edit `:root` variables in `styles.css`:

```css
:root {
    --primary: #0052cc;           /* Main blue */
    --primary-dark: #003d99;      /* Darker blue */
    --primary-light: #0066ff;     /* Lighter blue */
    --secondary: #ff6b35;         /* Orange */
    --accent: #00d4ff;            /* Cyber cyan */
    --accent-light: #33e0ff;      /* Light cyan */
}
```

## 📚 Font Awesome Icons

This site uses Font Awesome 6.4.0 icons. Browse available icons at: https://fontawesome.com/icons

## 🔧 Adding CV Download

1. Place your CV PDF in the same folder as `index.html` and name it `resume.pdf`
2. Edit the CTA button in `script.js`:

```javascript
ctaButton?.addEventListener('click', () => {
    window.location.href = 'resume.pdf';
});
```

## 📊 Statistics to Highlight

Consider including metrics that stand out for a PM:
- Number of projects managed
- Team members led
- Budget managed
- Success rate / On-time delivery percentage
- Client satisfaction scores
- Process improvements made

## 🤖 AI & PM Section Best Practices

Highlight your AI exploration:
- **Predictive Analytics**: Using AI for project forecasting
- **RPA**: Automating manual PM tasks
- **Generative AI**: Using ChatGPT for documentation and insights
- **Resource Optimization**: AI-driven team allocation
- **Risk Management**: ML-based risk prediction

## 💡 Pro Tips for HR Impact

1. **Keep it Updated**: Update projects and achievements regularly
2. **Use Specific Numbers**: "95% on-time delivery" beats "good performance"
3. **Showcase Growth**: Highlight AI & PM learning journey
4. **Professional Photo**: Replace the placeholder with a professional headshot
5. **Mobile-Friendly**: Test on mobile devices (already optimized)
6. **Fast Loading**: Optimize images before adding them
7. **SEO**: Add proper meta tags for search visibility

## 🌐 Deployment Options

### GitHub Pages (Free)
1. Push files to GitHub repository
2. Go to Settings → Pages
3. Select main branch as source
4. Access via `https://username.github.io/repository`

### Netlify (Free)
1. Visit netlify.com
2. Drag and drop your project folder
3. Instant deployment with custom domain

### Vercel (Free)
1. Visit vercel.com
2. Import your GitHub repository
3. One-click deployment

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Tips

1. Optimize images (use WebP format when possible)
2. Minimize CSS and JavaScript for production
3. Use lazy loading for images
4. Enable gzip compression on your server

## 📞 Support & Customization

Need help customizing? Here are key files:
- `index.html` - Content and structure
- `styles.css` - Design, colors, and animations
- `script.js` - Interactive features

## 📄 License

This template is free to use and modify for personal use.

---

**Made with ❤️ to help IT Project Managers stand out!**

Remember: Your resume website is an extension of your personal brand. Keep it updated, professional, and true to your skills!
