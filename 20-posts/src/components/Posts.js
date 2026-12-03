import Post from './Post'
import {useEffect, useState} from "react";

function Posts(props) {
    const [posts, setPosts] = useState([])
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(res => res.json())
            .then(data => setPosts(data))
            .catch(err => setError(err.message))
            .finally(() => setIsLoading(false))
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