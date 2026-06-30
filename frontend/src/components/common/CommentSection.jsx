import React, { useState, useEffect, useContext, useCallback } from 'react';
import axios from 'axios';
import { Modal, Button, Form, ListGroup, Spinner, Alert } from 'react-bootstrap';
import { UserContext } from '../../App';
import { FaComment, FaPaperPlane } from 'react-icons/fa';

const CommentSection = ({ blogId }) => {
  const [show, setShow] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');
  const user = useContext(UserContext);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const fetchComments = useCallback(async () => {
    try {
      setFetching(true);
      setError('');
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:8000/api/user/blog/${blogId}/comments`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        setComments(response.data.comments || []);
      } else {
        setError('Failed to load comments');
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
      setError('Failed to load comments. Please try again.');
    } finally {
      setFetching(false);
    }
  }, [blogId]);

  useEffect(() => {
    if (show) {
      fetchComments();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, blogId, fetchComments]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    if (!user.userLoggedIn) {
      setError('Please log in to comment');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `http://localhost:8000/api/user/blog/${blogId}/comment`,
        { text: newComment },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.data.success) {
        setNewComment('');
        await fetchComments(); // Refresh comments
      } else {
        setError('Failed to post comment');
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      setError(error.response?.data?.message || 'Failed to post comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={handleShow}
        className="btn btn-outline-primary btn-sm ms-2 d-flex align-items-center"
      >
        <FaComment className="me-1" />
        <span>Comment</span>
      </button>

      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="d-flex align-items-center">
            <FaComment className="me-2" />
            Comments
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {error && <Alert variant="danger">{error}</Alert>}
          
          {user.userLoggedIn ? (
            <Form onSubmit={handleAddComment} className="mb-4">
              <Form.Group controlId="commentText">
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  disabled={loading}
                  className="mb-2"
                />
              </Form.Group>
              <div className="d-flex justify-content-end">
                <Button 
                  variant="primary" 
                  type="submit" 
                  disabled={!newComment.trim() || loading}
                  className="d-flex align-items-center"
                >
                  {loading ? (
                    <>
                      <Spinner as="span" size="sm" animation="border" className="me-2" />
                      Posting...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="me-2" />
                      Post Comment
                    </>
                  )}
                </Button>
              </div>
            </Form>
          ) : (
            <Alert variant="info" className="text-center">
              Please <a href="/login" className="alert-link">log in</a> to leave a comment.
            </Alert>
          )}
          
          <div className="mt-4">
            <h5 className="mb-3">Comments ({comments.length})</h5>
            
            {fetching ? (
              <div className="text-center my-4">
                <Spinner animation="border" role="status">
                  <span className="visually-hidden">Loading comments...</span>
                </Spinner>
              </div>
            ) : comments.length > 0 ? (
              <ListGroup variant="flush">
                {comments.map((comment) => (
                  <ListGroup.Item key={comment._id} className="mb-3 border rounded">
                    <div className="d-flex w-100 justify-content-between mb-2">
                      <strong className="text-primary">{comment.username}</strong>
                      <small className="text-muted">
                        {new Date(comment.createdAt).toLocaleString()}
                      </small>
                    </div>
                    <p className="mb-0">{comment.text}</p>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            ) : (
              <div className="text-center py-4 text-muted">
                <p className="mb-0">No comments yet. Be the first to comment!</p>
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer className="border-top-0">
          <Button variant="outline-secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CommentSection;
