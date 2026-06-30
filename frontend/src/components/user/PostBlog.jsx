import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { Button, Form, Container } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

const PostBlog = () => {
   const location = useLocation();
   const [isEditing, setIsEditing] = useState(false);
   const [blogDetails, setBlogDetails] = useState({
      name: '',
      photo: null,
      message: ''
   })

   useEffect(() => {
      if (location.state?.blog) {
         setIsEditing(true);
         setBlogDetails({
            name: location.state.blog.name,
            message: location.state.blog.message,
            photo: null // Don't pre-fill photo
         });
      }
   }, [location.state]);

   const handleChange = (e) => {
      setBlogDetails({ ...blogDetails, [e.target.name]: e.target.value });
   }

   const handleImageChange = (e) => {
      const file = e.target.files[0];
      setBlogDetails({ ...blogDetails, photo: file });
   };


   const handleSubmit = async (e) => {
      e.preventDefault();

      // Check if all required fields are filled
      if (!blogDetails.name || !blogDetails.message) {
         return alert('Please fill in name and message');
      }
      if (!isEditing && !blogDetails.photo) {
         return alert('Please select an image');
      }

      try {
         const formData = new FormData();
         formData.append('name', blogDetails.name);
         formData.append('message', blogDetails.message);
         if (blogDetails.photo) {
            formData.append('photo', blogDetails.photo);
         }

         let response;
         if (isEditing) {
            response = await axios.patch(`http://localhost:8000/api/user/updateblog/${location.state.blog._id}`, formData, {
               headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`,
                  'Content-Type': 'multipart/form-data'
               },
            });
         } else {
            response = await axios.post('http://localhost:8000/api/user/postblog', formData, {
               headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`,
                  'Content-Type': 'multipart/form-data'
               },
            });
         }

         if (response.data.success) {
            alert(isEditing ? 'Blog updated successfully!' : 'Blog posted successfully!');
            // Reset form state
            setBlogDetails({
               name: '',
               photo: null,
               message: ''
            });
            setIsEditing(false);

            // Reset file input
            const fileInput = document.querySelector('input[type="file"]');
            if (fileInput) fileInput.value = '';

            // Redirect to blogs
            window.location.href = '/user/blogs';
         } else {
            alert(response.data.message || `Failed to ${isEditing ? 'update' : 'post'} blog`);
         }
      } catch (error) {
         console.error(`Error ${isEditing ? 'updating' : 'adding'} blog:`, error);
         alert(error.response?.data?.message || `Error ${isEditing ? 'updating' : 'posting'} blog. Please try again.`);
      }
   };
   return (
      <Container className='w-50 px-0 border rounded'>
         <Form onSubmit={handleSubmit} className='p-3'>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
               <Form.Label className="text-dark">User Name</Form.Label>
               <Form.Control name='name' value={blogDetails.name} onChange={handleChange} type="text" placeholder="Enter Your username" />
            </Form.Group>

            <Form.Group className="mb-3">
               <Form.Label className="text-dark">Image</Form.Label>
               <Form.Control
                  type="file"
                  name="photo"
                  onChange={handleImageChange}
               />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
               <Form.Label className="text-dark">Message</Form.Label>
               <Form.Control placeholder='messsage' name='message' value={blogDetails.message} onChange={handleChange} as="textarea" rows={3} />
            </Form.Group>
            <Button type='submit' variant='outline-primary'>{isEditing ? 'Update' : 'Post'}</Button>
         </Form>
      </Container>
   )
}

export default PostBlog
