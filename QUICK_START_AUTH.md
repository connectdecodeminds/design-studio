# Quick Start Guide - Authentication System

## 🚀 How to Use

### For Users

#### Creating a New Account
1. Navigate to: `http://localhost:5173/#/signup`
2. Fill in the form:
   - **Full Name**: Your name
   - **Email**: Your email address
   - **Password**: At least 8 characters (watch the strength indicator!)
   - **Confirm Password**: Same as password
3. Check the "I agree to Terms & Conditions" box
4. Click "Create Account"
5. You'll be automatically logged in and redirected to Personal Space

#### Logging In
1. Navigate to: `http://localhost:5173/#/login`
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to Personal Space

#### Accessing Personal Space
- **Direct Access**: Go to `http://localhost:5173/#/personal-space`
- **If Not Logged In**: You'll be redirected to login page
- **If Logged In**: You'll see all available assessments

#### Logging Out
- Click the "Logout" button in the top-right corner of Personal Space
- You'll be logged out and redirected to login page

### For Developers

#### Running the Application
```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

#### Authentication Flow

**Login Process:**
```typescript
// User submits login form
localStorage.setItem("isAuthenticated", "true");
localStorage.setItem("userEmail", email);
navigate("/personal-space");
```

**Signup Process:**
```typescript
// User submits signup form
// Validation checks:
// - All fields filled
// - Password >= 8 characters
// - Passwords match
// - Terms accepted

localStorage.setItem("isAuthenticated", "true");
localStorage.setItem("userEmail", email);
localStorage.setItem("userName", fullName);
navigate("/personal-space");
```

**Protected Route:**
```typescript
// PersonalSpace component checks on mount
useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
        navigate("/login");
    }
}, []);
```

**Logout Process:**
```typescript
// User clicks logout
localStorage.removeItem("isAuthenticated");
localStorage.removeItem("userEmail");
localStorage.removeItem("userName");
navigate("/login");
```

#### Key Components

**Login Page** (`src/pages/Login.tsx`)
- Email/password form
- Show/hide password toggle
- Link to signup
- Responsive layout

**Signup Page** (`src/pages/Signup.tsx`)
- Full registration form
- Password strength indicator
- Terms acceptance
- Validation

**Personal Space** (`src/pages/PersonalSpace.tsx`)
- Auth check on mount
- Logout button
- Assessment selection

#### Customization

**Change Colors:**
Edit `src/index.css`:
```css
--primary: 174 65% 45%;  /* Teal - Login theme */
--secondary: 32 85% 55%; /* Orange - Signup theme */
--accent: 270 45% 35%;   /* Purple - Headings */
```

**Change Validation Rules:**
Edit validation in respective page files:
```typescript
// In Signup.tsx
const validatePassword = (password: string) => {
    return password.length >= 8; // Change minimum length
};
```

**Add More Fields:**
```typescript
// Add to formData state
const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",      // NEW FIELD
    password: "",
    confirmPassword: "",
});
```

#### Integration with Backend

**Replace localStorage with API calls:**

```typescript
// Example API integration
const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        
        if (response.ok) {
            // Store JWT token
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            navigate("/personal-space");
        } else {
            toast({
                title: "Error",
                description: data.message,
                variant: "destructive",
            });
        }
    } catch (error) {
        toast({
            title: "Error",
            description: "Network error. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
};
```

## 📱 URLs

- **Home**: `http://localhost:5173/`
- **Login**: `http://localhost:5173/#/login`
- **Signup**: `http://localhost:5173/#/signup`
- **Personal Space**: `http://localhost:5173/#/personal-space`
- **Privacy Policy**: `http://localhost:5173/#/privacy`
- **Terms**: `http://localhost:5173/#/terms`

## 🎨 Design Features

### Login Page
- Gradient background: primary/5 to secondary/5
- Two-column layout (desktop)
- Feature badges (Secure & Private, Track Progress)
- Smooth animations

### Signup Page
- Gradient background: secondary/5 to primary/5
- Password strength indicator
- Benefits checklist
- Terms checkbox

### Personal Space
- Auth-protected
- Logout button (top-right)
- Bilingual support (EN/HI)
- Assessment categories

## 🔒 Security Notes

**Current Implementation (Demo):**
- Uses localStorage (not secure for production)
- No password hashing
- No backend validation
- Simulated API delays

**For Production:**
- ✅ Use JWT tokens with httpOnly cookies
- ✅ Hash passwords with bcrypt
- ✅ Implement CSRF protection
- ✅ Add rate limiting
- ✅ Use HTTPS only
- ✅ Implement session timeout
- ✅ Add email verification
- ✅ Implement 2FA

## 🐛 Troubleshooting

**Issue**: Can't access Personal Space
- **Solution**: Make sure you're logged in. Check browser localStorage for "isAuthenticated" key.

**Issue**: Signup form not submitting
- **Solution**: Check all validation requirements:
  - All fields filled
  - Password >= 8 characters
  - Passwords match
  - Terms accepted

**Issue**: Logout not working
- **Solution**: Check browser console for errors. Ensure localStorage is accessible.

**Issue**: Redirects not working
- **Solution**: Ensure React Router is properly configured in App.tsx

## 📞 Support

For questions or issues:
- Email: privacy@decodeminds.in
- Check: `AUTHENTICATION_IMPLEMENTATION.md` for detailed documentation

## ✅ Testing Checklist

- [ ] Can create new account
- [ ] Can login with credentials
- [ ] Can't access Personal Space without login
- [ ] Redirected to login when not authenticated
- [ ] Can logout successfully
- [ ] Password strength indicator works
- [ ] Form validation works
- [ ] Toast notifications appear
- [ ] Responsive on mobile
- [ ] All links work
