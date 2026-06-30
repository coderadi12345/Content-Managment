import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import Stack from '@mui/material/Stack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import { Container } from 'react-bootstrap';
import IconButton from '@mui/material/IconButton';
import { UserContext } from '../../App';
import Spinner from 'react-bootstrap/Spinner';
import CommentSection from '../common/CommentSection';
import { FaRegComment } from 'react-icons/fa';

const Home = () => {
   const user = useContext(UserContext)
   const [AllBlogs, setAllBlogs] = useState([])
   const [likedStatus, setLikedStatus] = useState({});


   const getAllBlogs = async () => {
      await axios.get('http://localhost:8000/api/user/getblogs')
         .then((res) => {
            <Spinner animation="grow" variant="warning" />
            setAllBlogs(res.data.data);
         })
         .catch((err) => {
            console.error(err);
         });
   };
   useEffect(() => {
      getAllBlogs();
   }, [])

   const handleLikes = async (blogId, userId, likes) => {
      

      const updatedLikedStatus = { ...likedStatus };

      if (!updatedLikedStatus[userId]) {
         updatedLikedStatus[userId] = {};
      }

      if (!updatedLikedStatus[userId][blogId]) {
         updatedLikedStatus[userId][blogId] = true;
         setAllBlogs((prevBlogs) =>
            prevBlogs.map((blog) =>
               blog._id === blogId ? { ...blog, likes: blog.likes + 1 } : blog
            )
         );
      } else {
         updatedLikedStatus[userId][blogId] = false;
         setAllBlogs((prevBlogs) =>
            prevBlogs.map((blog) =>
               blog._id === blogId ? { ...blog, likes: blog.likes - 1 } : blog
            )
         );
      }

      setLikedStatus(updatedLikedStatus);

      try {
         await axios.post(`http://localhost:8000/api/user/updatelikes/${blogId}`, {
            blogId: blogId,
            likeCount: updatedLikedStatus[userId][blogId] ? likes + 1 : likes - 1, // Adjust the like count based on the action
         });
      } catch (error) {
         console.error(error);
      }
   };

   return (
      <Container className='px-0'>
         <Row xs={1} md={2} lg={3} className="g-4">
            {AllBlogs && AllBlogs.length > 0 ?
               AllBlogs.slice().reverse().map((blog) => (
                  <Col key={blog._id}>
                     <Card className='blog-card h-100'>
                        <Card.Img variant="top" src={`http://localhost:8000${blog.photo.path}`} />
                        <Card.Body className="d-flex flex-column">
                           <Card.Title>{blog.name}</Card.Title>
                           {user.userLoggedIn && (
                              <Stack direction="row" spacing={1}>
                                 <IconButton
                                    onClick={() => handleLikes(blog._id, user.userData._id, blog.likes)}
                                    aria-label="like"
                                    size="small"
                                    sx={{ color: '#6366f1' }}
                                 >
                                    <FavoriteIcon fontSize="small" />
                                 </IconButton>
                              </Stack>
                           )}

                           <div className='d-flex align-items-center mb-2 text-muted small'>
                              <span className="me-3">{blog.likes} Likes</span>
                              <span className="d-flex align-items-center">
                                 <FaRegComment className="me-1" />
                                 <span className="ms-1">
                                    <CommentSection blogId={blog._id} />
                                 </span>
                              </span>
                           </div>
                           <div className="flex-grow-1">
                              <p className="text-slate-600 mb-2" style={{ lineHeight: 1.6 }}>
                                 {blog.message}
                              </p>
                              <p className="text-slate-400 small mb-0">
                                 {new Date(blog.createdAt).toLocaleString()}
                              </p>
                           </div>
                        </Card.Body>
                     </Card>
                  </Col>
               )) : (
                  <Col xs={12}>
                     <div className="text-center py-16 text-slate-500">
                        <p className="text-lg">No blogs yet. Be the first to share something!</p>
                     </div>
                  </Col>
               )}
         </Row>
      </Container>
   )
}

export default Home
