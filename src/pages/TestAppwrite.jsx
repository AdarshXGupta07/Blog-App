import React, { useEffect } from 'react'
import { Container } from '../components'
import { service as appwriteService } from '../appwrite/config'
import { isConfigured, isDatabaseConfigured, isCollectionConfigured, isBucketConfigured } from '../conf/conf'

function TestAppwrite() {
    useEffect(() => {
        console.log("Testing Appwrite connection...");

        if (!isConfigured) {
            console.log("❌ Appwrite is not configured");
            console.log("📝 Please update your .env file with actual Appwrite credentials");
            console.log("🔗 Go to: https://cloud.appwrite.io");
            return;
        }

        // Test basic connection
        appwriteService.getPosts().then((posts) => {
            console.log("✅ Appwrite posts connection successful!");
            console.log("Posts:", posts);

            if (posts.documents && posts.documents.length > 0) {
                console.log("📄 Sample post:", posts.documents[0]);

                // Test image access for first post with image
                const firstPostWithImage = posts.documents.find(post => post.featuredimage);
                if (firstPostWithImage) {
                    console.log("🖼️ Testing image access for post:", firstPostWithImage.title);
                    const imageUrl = appwriteService.getFilePreview(firstPostWithImage.featuredimage);
                    console.log("🖼️ Image URL:", imageUrl);

                    // Test if image loads
                    const testImg = new Image();
                    testImg.onload = () => {
                        console.log("✅ Test image loaded successfully!");
                    };
                    testImg.onerror = () => {
                        console.log("❌ Test image failed to load!");
                        console.log("🔍 Check Appwrite bucket permissions for public access");
                    };
                    testImg.src = imageUrl;
                }
            } else {
                console.log("ℹ️ No posts found in database. This could be normal if no posts have been created yet.");
            }
        }).catch((error) => {
            console.error("❌ Appwrite connection failed:", error);
            console.error("🔍 Possible issues:");
            console.error("   - Database/collection doesn't exist in Appwrite");
            console.error("   - Project ID is incorrect");
            console.error("   - Database/collection permissions");
            console.error("   - Network connectivity issues");
        });
    }, []);

    return (
        <div className='w-full py-8'>
            <Container>
                <div className='text-center'>
                    <h1 className='text-3xl font-bold mb-4'>Appwrite Configuration Test</h1>
                    <p className='text-gray-400 mb-8'>Check console for detailed test results and setup guidance</p>

                    {/* Configuration Status */}
                    <div className='mb-8 p-6 bg-gray-800/50 rounded-xl border border-gray-700/50'>
                        <h2 className='text-xl font-semibold mb-4 text-white'>Configuration Status</h2>
                        <div className='space-y-3 text-left'>
                            <div className={`flex items-center space-x-3 ${isConfigured ? 'text-green-400' : 'text-red-400'}`}>
                                <div className={`w-3 h-3 rounded-full ${isConfigured ? 'bg-green-400' : 'bg-red-400'}`}></div>
                                <span>Project Configuration: {isConfigured ? '✅ Configured' : '❌ Not Configured'}</span>
                            </div>
                            <div className={`flex items-center space-x-3 ${isDatabaseConfigured ? 'text-green-400' : 'text-red-400'}`}>
                                <div className={`w-3 h-3 rounded-full ${isDatabaseConfigured ? 'bg-green-400' : 'bg-red-400'}`}></div>
                                <span>Database Configuration: {isDatabaseConfigured ? '✅ Configured' : '❌ Not Configured'}</span>
                            </div>
                            <div className={`flex items-center space-x-3 ${isCollectionConfigured ? 'text-green-400' : 'text-red-400'}`}>
                                <div className={`w-3 h-3 rounded-full ${isCollectionConfigured ? 'bg-green-400' : 'bg-red-400'}`}></div>
                                <span>Collection Configuration: {isCollectionConfigured ? '✅ Configured' : '❌ Not Configured'}</span>
                            </div>
                            <div className={`flex items-center space-x-3 ${isBucketConfigured ? 'text-green-400' : 'text-red-400'}`}>
                                <div className={`w-3 h-3 rounded-full ${isBucketConfigured ? 'bg-green-400' : 'bg-red-400'}`}></div>
                                <span>Bucket Configuration: {isBucketConfigured ? '✅ Configured' : '❌ Not Configured'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Setup Instructions */}
                    {!isConfigured && (
                        <div className='mb-8 p-6 bg-blue-900/20 rounded-xl border border-blue-500/30'>
                            <h3 className='text-lg font-semibold mb-4 text-blue-300'>🚀 Setup Instructions</h3>
                            <div className='text-left space-y-2 text-sm text-gray-300'>
                                <p><strong>1.</strong> Go to <a href="https://cloud.appwrite.io" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Appwrite Cloud</a></p>
                                <p><strong>2.</strong> Create a new project or select existing one</p>
                                <p><strong>3.</strong> Go to Settings → API Keys and copy the Project ID</p>
                                <p><strong>4.</strong> Create a Database with collection named "posts"</p>
                                <p><strong>5.</strong> Create a Storage bucket named "images"</p>
                                <p><strong>6.</strong> Update your .env file with the actual IDs</p>
                                <p><strong>7.</strong> Refresh this page to test the connection</p>
                            </div>
                        </div>
                    )}

                    {/* Test Results */}
                    <div className='p-4 bg-gray-800 rounded-lg border border-gray-700/50'>
                        <h3 className='text-lg font-semibold mb-2'>Test Results:</h3>
                        <p className='text-sm text-gray-400'>Open your browser's developer console (F12) to see detailed test results and error messages.</p>
                    </div>

                    {/* Current Configuration */}
                    <div className='mt-6 p-4 bg-gray-800/30 rounded-lg border border-gray-700/30'>
                        <h4 className='text-sm font-medium mb-2 text-gray-300'>Current Configuration:</h4>
                        <div className='text-xs text-gray-500 font-mono break-all'>
                            <div>Project ID: {import.meta.env.VITE_APPWRITE_PROJECT_ID || 'Not set'}</div>
                            <div>Database ID: {import.meta.env.VITE_APPWRITE_DATABASE_ID || 'Not set'}</div>
                            <div>Collection ID: {import.meta.env.VITE_APPWRITE_COLLECTION_ID || 'Not set'}</div>
                            <div>Bucket ID: {import.meta.env.VITE_APPWRITE_BUCKET_ID || 'Not set'}</div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default TestAppwrite
