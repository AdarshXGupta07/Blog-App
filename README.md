# MegaBlog - React Application

A modern, full-stack blog application built with React, Tailwind CSS, Redux Toolkit, and Appwrite backend.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Authentication**: Complete user registration and login system
- **Post Management**: Create, read, update, and delete blog posts
- **Image Upload**: Support for featured images with Appwrite Storage
- **Responsive Design**: Works perfectly on all device sizes
- **Dark Theme**: Professional dark theme with custom color palette
- **Animations**: Smooth animations and transitions with Framer Motion
- **SEO Friendly**: Proper meta tags and semantic HTML

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1, React Router DOM 7.9.3
- **State Management**: Redux Toolkit, React Redux
- **Styling**: Tailwind CSS 3.4.18
- **Animations**: Framer Motion 12.23.24
- **Backend**: Appwrite 21.0.0
- **Forms**: React Hook Form 7.63.0
- **Icons**: Heroicons 2.2.0
- **Build Tool**: Vite 7.1.7

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd megablog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Appwrite**
   - Create a new project in [Appwrite Cloud](https://cloud.appwrite.io)
   - Get your Project ID from the project settings
   - Create a database and collection for posts
   - Create a storage bucket for images
   - Update the `.env` file with your credentials

4. **Update Environment Variables**
   ```env
   VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
   VITE_APPWRITE_PROJECT_ID=your_actual_project_id
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_collection_id
   VITE_APPWRITE_BUCKET_ID=your_bucket_id
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Appwrite Setup

### Database Schema

Create a collection named `posts` with the following attributes:

- `title` (String)
- `content` (String)
- `featuredimage` (String) - File ID from storage
- `status` (String) - "active" or "inactive"
- `userid` (String) - User ID of the author

### Storage Setup

1. Create a storage bucket named `images`
2. Set bucket permissions to allow authenticated users to upload
3. Set file permissions to allow public read access

### Authentication

The app uses Appwrite's built-in authentication with email/password.

## 📁 Project Structure

```
src/
├── appwrite/          # Appwrite configuration and services
│   ├── auth.js        # Authentication service
│   └── config.js      # Database and storage service
├── components/        # Reusable UI components
│   ├── Header/        # Navigation header
│   ├── Footer/        # Footer component
│   ├── AuthLayout.jsx # Route protection
│   ├── Login.jsx      # Login form
│   ├── SignUp.jsx     # Registration form
│   ├── PostCard.jsx   # Post preview card
│   └── ...
├── pages/             # Page components
│   ├── Home.jsx       # Landing page
│   ├── AllPosts.jsx   # List all posts
│   ├── AddPost.jsx    # Create/Edit post
│   ├── Post.jsx       # Single post view
│   └── TestAppwrite.jsx # Testing page
├── store/             # Redux store configuration
└── conf/              # Appwrite configuration
```

## 🚨 Troubleshooting

### Common Issues & Solutions

#### 1. **Error: "Home is not defined"**
**Problem**: The Home component is not properly imported in App.jsx
**Solution**: Ensure all page components are imported:
```javascript
import Home from './pages/Home'
import AllPosts from './pages/AllPosts'
import AddPost from './pages/AddPost'
import Post from './pages/Post'
import TestAppwrite from './pages/TestAppwrite'
import AuthLayout from './components/AuthLayout'
```

#### 2. **Error: "Project with the requested ID could not be found"**
**Problem**: Appwrite credentials are not configured or invalid
**Solution**:
1. Update your `.env` file with actual Appwrite credentials:
```env
VITE_APPWRITE_PROJECT_ID=your_actual_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```
2. The app will work without Appwrite configured (shows no posts)
3. To enable full functionality, follow the Appwrite setup instructions above

#### 3. **App Crashes on Startup**
**Problem**: Missing component imports or CSS class issues
**Solutions**:
- Check that all components are properly exported from `src/components/index.jsx`
- Verify CSS classes are defined in `src/index.css` or `tailwind.config.js`
- Check browser console for detailed error messages

#### 4. **Build Errors**
```bash
npm run build
```
Check for TypeScript or syntax errors in the console output.

#### 5. **Port 5173 Already in Use**
```bash
npx kill-port 5173
npm run dev
```

#### 6. **Missing Dependencies**
```bash
npm install
```

### Testing & Debugging

1. **Development Server**: `http://localhost:5173`
2. **Testing Page**: Visit `http://localhost:5173/test` for Appwrite diagnostics
3. **Build Test**: Run `npm run build` to check for compilation errors
4. **Browser Console**: Check for runtime JavaScript errors

### Getting Appwrite Credentials

1. Go to [Appwrite Cloud](https://cloud.appwrite.io)
2. Create a new project or select existing one
3. Go to Settings → API Keys
4. Copy the Project ID
5. Create database and collection for posts
6. Create storage bucket for images
7. Update `.env` file with your credentials
