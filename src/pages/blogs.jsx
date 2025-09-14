import React, { useEffect, useState} from "react";

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [newBlog, setNewBlog] = useState({ title: "", content: "" });
    const [editingBlogId, setEditingBlogId] = useState(null);
    const [editingBlog, setEditingBlog] = useState({ title: "", content: "" });

    const fetchBlogs = async () => {
        try {
            const response = await fetch('http://localhost:3002/', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            setBlogs(data.blogs);
            console.log(data);
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
    };
    
    const createBlog = async () => {
        try {
            const response = await fetch('http://localhost:3002/api/blogs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', 

                },
                body: JSON.stringify(newBlog),
            });
            await response.json();
            setNewBlog({ title: "", content: "" });
        } catch (error) {
            console.error("Error creating blog:", error);
        }
    };

    const startEditing = (post) => {
        setEditingBlogId(post.id);
        setEditingBlog({ title: post.title, content: post.content });
    };

    const submitEdit = async (e) => {
        e.preventDefault();
        await updateBlog(editingBlogId, editingBlog);
        setEditingBlogId(null);
        setEditingBlog({ title: "", content: "" });
        fetchBlogs();
    }

    const updateBlog = async (id, blogData) => {
        try {
            const response = await fetch(`http://localhost:3002/blogs/${id}`, { 
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json', 
                },
                body: JSON.stringify(blogData),
            });
            const updatedBlog = await response.json();
        } catch (error) {
            console.error("Error updating blog:", error);
        }
    };


        useEffect(() => {
        fetchBlogs();
    }, []);


    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>Welcome to my page!</h1>
            <p>This is the blogs page.</p>
            <button onClick={fetchBlogs}>All Blogs</button>
            {blogs.map(post => (
                <div key={post.id}
                    style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
                    <h2>{post.title}</h2>
                    <p>{post.content}</p>
            <button onClick={() => startEditing(post)}>Edit Blog</button>
            {editingBlogId === post.id  && (
                <form onSubmit={submitEdit}>
                    <input type="text" placeholder="Title" value={editingBlog.title} onChange={(e) => setEditingBlog({...editingBlog, title: e.target.value})} />
                    <input type="text" placeholder="Content" value={editingBlog.content} onChange={(e) => setEditingBlog({...editingBlog, content: e.target.value})}/>
                    <button type="submit">Submit Edit</button>
                </form>
            )}
            </div>
            ))}

            <h3>Create Blog</h3>
            <form onSubmit={(e) => { e.preventDefault(); createBlog(); }}>
                <input type="text" placeholder="Title" value={newBlog.title} onChange={(e) => setNewBlog({...newBlog, title: e.target.value})} />
                <input type="text" placeholder="Content" value={newBlog.content} onChange={(e) => setNewBlog({...newBlog, content: e.target.value})}/>
                <button type="submit">Create Blog</button>
            </form>
        </div>
    )  
}

export default Blogs;