import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Container } from '../components'
import { service as appwriteService } from '../appwrite/config'
import { useSelector } from 'react-redux'

function Post() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const userData = useSelector((state) => state.auth.userData)

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPost(post)
                }
            }).catch((error) => {
                console.error("Error fetching post:", error)
            }).finally(() => {
                setLoading(false)
            })
        } else {
            setLoading(false)
        }
    }, [slug])

    const handleEdit = () => {
        navigate(`/add-post`, { state: { post } })
    }

    const isAuthor = post && userData && post.userid === userData.$id

    if (loading) {
        return (
            <div className='w-full py-8'>
                <Container>
                    <div className='flex justify-center items-center min-h-[50vh]'>
                        <div className='text-center'>
                            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
                            <p className='text-gray-400'>Loading post...</p>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    if (!post) {
        return (
            <div className='w-full py-8'>
                <Container>
                    <div className='flex flex-col items-center justify-center min-h-[50vh]'>
                        <h1 className='text-3xl font-bold mb-4'>Post Not Found</h1>
                        <p className='text-gray-400 text-center'>The post you're looking for doesn't exist.</p>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className='w-full py-8'>
            <Container size="xl" padding="lg">
                <div className='max-w-6xl mx-auto'>
                    <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
                        {/* Left: Featured image */}
                        <div className='lg:col-span-5 order-2 lg:order-1'>
                            {post.featuredimage && (
                                <div className='mb-6'>
                                    <img
                                        src={appwriteService.getFilePreview(post.featuredimage)}
                                        alt={post.title}
                                        className='w-full max-h-[70vh] object-contain rounded-xl bg-gray-800/40'
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                        }}
                                        onLoad={() => {
                                            console.log("Post page image loaded successfully:", post.featuredimage);
                                        }}
                                        crossOrigin="anonymous"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Right: Title, actions, content */}
                        <div className='lg:col-span-7 order-1 lg:order-2'>
                            <div className='mb-4'>
                                <h1 className='text-4xl font-bold'>{post.title}</h1>
                            </div>
                            {isAuthor && (
                                <div className='flex justify-end mb-6'>
                                    <button
                                        onClick={handleEdit}
                                        className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'
                                    >
                                        Edit Post
                                    </button>
                                </div>
                            )}

                            <div className='prose prose-invert max-w-none'>
                                <div className='text-gray-300 leading-relaxed whitespace-pre-wrap'>
                                    {post.content}
                                </div>
                            </div>

                            <div className='mt-8 pt-6 border-t border-gray-700'>
                                <div className='flex items-center justify-between text-sm text-gray-400'>
                                    <span>Status: {post.status}</span>
                                    <span>Author ID: {post.userid}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Post
