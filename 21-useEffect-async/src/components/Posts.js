import Post from './Post'
import {useEffect, useState} from "react";

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function Posts(props) {
    const [posts, setPosts] = useState([])
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function fetchPosts() {
            try {
                const res = await fetch(API_URL)
                const posts = await res.json()
                setPosts(posts)
            } catch (e) {
                setError(e.message)
            }

            setIsLoading(false)
        }

        fetchPosts()
    },[])

    if (error) {
        return (
            <h1 className="error">
                Error: {error}
            </h1>
        )
    }

    return (
        <div>
            <h1>Posts</h1>
            <hr/>
            { isLoading ? <h1>Loading...</h1> : posts.map(post => (
                <Post {...post} key={post.id} />
            ))}
        </div>
    )
}

export default Posts;