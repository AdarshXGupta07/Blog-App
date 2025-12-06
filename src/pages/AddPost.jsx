import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Container, PostForm } from '../components'

function AddPost() {
    const location = useLocation()
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    const post = location.state?.post

    // If trying to edit and user is not the author, block access
    useEffect(() => {
        if (post && (!userData || userData.$id !== post.userid)) {
            navigate('/')
        }
    }, [post, userData, navigate])

    return (
        <div className='w-full py-8'>
            <Container>
                <h1 className='text-3xl font-bold mb-8'>{post ? 'Edit Post' : 'Add New Post'}</h1>
                <PostForm post={post} />
            </Container>
        </div>
    )
}

export default AddPost
