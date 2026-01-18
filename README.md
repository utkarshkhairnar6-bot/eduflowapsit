# EduFlow - Student-Teacher Learning Platform

A modern, production-ready digital learning platform built with Next.js, Firebase, and TypeScript. EduFlow enables teachers to create classes, upload materials, create assignments and tests, while students can join classes, submit assignments, and take online tests.

## 🚀 Features

### Teacher Features
- ✅ Create and manage classes with auto-generated join codes
- ✅ Upload study materials (PDF files)
- ✅ Create assignments with deadlines
- ✅ Create MCQ-based online tests with timers
- ✅ View and download student submissions
- ✅ Track analytics and student progress

### Student Features
- ✅ Join classes using join codes
- ✅ View and download study materials
- ✅ Submit assignments (PDF/images)
- ✅ Attempt online tests with countdown timer
- ✅ View submission status and test results

### Security & Performance
- 🔐 Role-based access control (Teacher/Student)
- 🔐 Firebase Authentication
- 🔐 Firestore and Storage security rules
- ⚡ Server-side rendering with Next.js
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS and glassmorphism effects

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.x or higher
- **npm** or **yarn**
- A **Firebase account** (free tier works perfectly)

## 🛠️ Installation & Setup

### Step 1: Clone the Repository

```bash
cd EduFlow
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select an existing project
3. Enable the following services:
   - **Authentication** → Enable Email/Password provider
   - **Firestore Database** → Create database in production mode
   - **Storage** → Enable Firebase Storage

### Step 4: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Register your app (name it "EduFlow")
5. Copy the Firebase configuration object

### Step 5: Configure Environment Variables

1. Copy the `.env.example` file:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and fill in your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

### Step 6: Deploy Security Rules

#### Deploy Firestore Rules:
1. In Firebase Console, go to **Firestore Database** → **Rules**
2. Replace the default rules with the contents of `firestore.rules`
3. Click **Publish**

#### Deploy Storage Rules:
1. In Firebase Console, go to **Storage** → **Rules**
2. Replace the default rules with the contents of `storage.rules`
3. Click **Publish**

Alternatively, you can use Firebase CLI:
```bash
# Install Firebase CLI (if not already installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init

# Deploy security rules
firebase deploy --only firestore:rules,storage:rules
```

### Step 7: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
EduFlow/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── (auth)/              # Authentication pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── teacher/             # Teacher dashboard & features
│   │   │   ├── classes/
│   │   │   └── page.tsx
│   │   ├── student/             # Student dashboard & features
│   │   │   ├── classes/
│   │   │   ├── join/
│   │   │   └── page.tsx
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page (redirects based on role)
│   │   └── globals.css          # Global styles
│   ├── components/              # Reusable components
│   │   ├── ui/                  # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── FileUpload.tsx
│   │   │   └── Modal.tsx
│   │   ├── layouts/
│   │   │   └── DashboardLayout.tsx
│   │   ├── ClassCard.tsx
│   │   ├── AssignmentCard.tsx
│   │   └── TestCard.tsx
│   ├── contexts/                # React contexts
│   │   └── AuthContext.tsx
│   ├── lib/                     # Utilities and Firebase config
│   │   ├── firebase/
│   │   │   ├── config.ts        # Firebase initialization
│   │   │   ├── auth.ts          # Authentication functions
│   │   │   ├── db.ts            # Firestore operations
│   │   │   └── storage.ts       # Storage operations
│   │   └── utils/
│   │       ├── joinCode.ts      # Join code generation
│   │       ├── validation.ts    # Form validation
│   │       └── date.ts          # Date utilities
│   └── types/                   # TypeScript type definitions
│       └── index.ts
├── firestore.rules              # Firestore security rules
├── storage.rules                # Storage security rules
├── .env.example                 # Environment variables template
├── .env.local                   # Your environment variables (gitignored)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🎯 Usage Guide

### For Teachers

1. **Register/Login**
   - Create an account and select "Teacher" role
   
2. **Create a Class**
   - Click "Create Class" button
   - Fill in class name and description
   - A unique 6-character join code is generated automatically
   - Share this code with your students

3. **Upload Materials**
   - Navigate to your class
   - Upload PDF study materials
   
4. **Create Assignments**
   - Set assignment title, description, and deadline
   - Students can upload submissions (PDF/images)

5. **Create Tests**
   - Add MCQ questions with 4 options each
   - Set duration and total marks
   - Tests are auto-evaluated

### For Students

1. **Register/Login**
   - Create an account and select "Student" role

2. **Join a Class**
   - Click "Join Class"
   - Enter the 6-character join code from your teacher

3. **Access Materials**
   - View and download study materials from your classes

4. **Submit Assignments**
   - Upload PDF or image files before the deadline

5. **Take Tests**
   - Attempt MCQ tests within the time limit
   - View results immediately after submission

## 🚀 Deployment

### Deploy to Vercel (Frontend)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add environment variables from `.env.local`
6. Click "Deploy"

### Deploy Firebase Functions (Backend - Optional)

If you add Cloud Functions:
```bash
firebase deploy --only functions
```

## 🔒 Security

- ✅ Firestore security rules prevent unauthorized data access
- ✅ Storage rules enforce file type and size limits
- ✅ Role-based access control (Teacher/Student)
- ✅ Users can only access their own data and authorized classes
- ✅ All sensitive credentials in environment variables

## 📊 Firebase Free Tier Limits

Be aware of these limits (should be sufficient for small-medium classes):
- **Firestore**: 50K reads/day, 20K writes/day
- **Storage**: 5GB total, 1GB/day downloads
- **Authentication**: Unlimited
- **Functions**: 125K invocations/day

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Backend**: Firebase (Auth, Firestore, Functions, Storage)
- **Deployment**: Vercel (frontend), Firebase (backend)
- **Form Handling**: React Hook Form
- **File Upload**: React Dropzone
- **Date Handling**: date-fns

## 🐛 Troubleshooting

### Common Issues

**Firebase Authentication Not Working**
- Ensure Email/Password authentication is enabled in Firebase Console
- Check that environment variables in `.env.local` are correct

**Files Not Uploading**
- Verify Storage security rules are deployed
- Check file size (max 10MB)
- Ensure file type is PDF (materials) or PDF/Image (submissions)

**Class Join Code Not Working**
- Code must be exactly 6 characters
- Code is case-insensitive (auto-converted to uppercase)

**Build Errors**
- Run `npm install` to ensure all dependencies are installed
- Delete `.next` folder and rebuild: `rm -rf .next && npm run build`

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using Next.js and Firebase

---

**Ready to get started?** Follow the installation guide above and start managing your digital classroom! 🎓
