import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'
import { service as appwriteService } from '../appwrite/config'
import { Link } from 'react-router-dom'

function AllPosts() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    
    const handleDelete = async (id) => {
        try {
            await appwriteService.deletePost(id)
            setPosts((prev) => prev.filter((p) => p.$id !== id))
        } catch (error) {
            console.error('AllPosts - delete failed:', error)
            throw error
        }
    }

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            console.log("AllPosts - posts received:", posts);
            if (posts) {
                console.log("AllPosts - documents:", posts.documents);
                console.log("AllPosts - total posts:", posts.documents?.length || 0);
                setPosts(posts.documents)
            }
        }).catch((error) => {
            console.error("AllPosts - Error fetching posts:", error);
            console.error("AllPosts - Configuration check:", {
                isDatabaseConfigured: import.meta.env.VITE_APPWRITE_DATABASE_ID ? 'configured' : 'not configured',
                databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
                collectionId: import.meta.env.VITE_APPWRITE_COLLECTION_ID
            });
            setPosts([]); // Set empty array on error to prevent crashes
        }).finally(() => {
            setLoading(false)
        })
    }, [])

    if (loading) {
        return (
            <div className='w-full py-8'>
                <Container>
                    <div className='flex justify-center items-center min-h-[50vh]'>
                        <div className='text-center'>
                            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
                            <p className='text-gray-400'>Loading posts...</p>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    if (posts.length === 0) {
        return (
            <div className='w-full py-8'>
                <Container>
                    <div className='flex flex-col items-center justify-center min-h-[50vh]'>
                        <h1 className='text-3xl font-bold mb-4'>All Posts</h1>
                        <div className='text-center max-w-md'>
                            <p className='text-gray-400 mb-4'>
                                {import.meta.env.VITE_APPWRITE_DATABASE_ID
                                    ? 'No posts found. Create your first post!'
                                    : 'Appwrite is not configured. Please set up your Appwrite credentials first.'}
                            </p>
                            <p className='text-sm text-gray-500 mb-6'>
                                Visit the <strong>/test</strong> page to check your Appwrite configuration and setup instructions.
                            </p>
                            {import.meta.env.VITE_APPWRITE_DATABASE_ID && (
                                <Link
                                    to="/add-post"
                                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                    </svg>
                                    Create Your First Post
                                </Link>
                            )}
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className='w-full py-8'>
            <Container>
                <h1 className='text-3xl font-bold mb-8'>All Posts</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {posts.map((post) => (
                        <div key={post.$id}>
                            <PostCard {...post} onDelete={handleDelete} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPosts
