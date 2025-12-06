import React, { useState } from "react";
import { useSelector } from "react-redux";
import { service as appwriteService } from "../appwrite/config";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

function PostCard({ $id, title, featuredimage, status, userid, onDelete }) {
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [imageError, setImageError] = React.useState(false);
  const [imageUrl, setImageUrl] = React.useState('');
  const authStatus = useSelector((state) => state.auth.status);
  const userData = useSelector((state) => state.auth.userData);
  const canDelete = !!authStatus && userData && userid === userData.$id;

  React.useEffect(() => {
    if (featuredimage) {
      try {
        const url = appwriteService.getFilePreview(featuredimage);
        console.log('Generated image URL:', url);
        setImageUrl(url);
        setImageError(false);
      } catch (error) {
        console.error('Error generating image URL:', error);
        setImageError(true);
      }
    }
  }, [featuredimage]);

  return (
    <Link to={`/post/${$id}`} className="block group">
      <div className="glass-card rounded-2xl overflow-hidden card-hover border border-neutral-700/50 hover:border-primary-500/30">
        <div className="w-full h-48 bg-neutral-800 overflow-hidden relative group/card">
          {/* Delete Button (only for the post author when signed in and handler provided) */}
          {canDelete && onDelete && (
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowDeleteConfirm(true);
              }}
              className="absolute top-2 right-2 z-10 p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-200"
              disabled={isDeleting}
              title="Delete post"
            >
              {isDeleting ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          )}
          {featuredimage && !imageError ? (
            <>
              <img
                src={imageUrl}
                alt={title || 'Post image'}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                onError={(e) => {
                  console.error('Error loading image:', {
                    imageUrl,
                    featuredimage,
                    error: e
                  });
                  setImageError(true);
                }}
                crossOrigin="anonymous"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neutral-700 to-neutral-800">
              <div className="text-center">
                <svg className="w-12 h-12 text-neutral-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-neutral-400 text-sm font-medium">No Image</span>
              </div>
            </div>
          )}

          {/* Status badge (moved to left to avoid overlap with delete) */}
          {status && (
            <div className="absolute top-3 left-3">
              <span className={`text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm ${
                status === 'active'
                  ? 'bg-success-500/20 text-success-300 border border-success-500/30'
                  : 'bg-error-500/20 text-error-300 border border-error-500/30'
              }`}>
                {status}
              </span>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal (only when handler provided) */}
        {canDelete && onDelete && showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-white mb-4">Delete Post</h3>
              <p className="text-gray-300 mb-6">Are you sure you want to delete this post? This action cannot be undone.</p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDeleteConfirm(false);
                  }}
                  className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700 transition-colors"
                  disabled={isDeleting}
                >
                  Cancel
                </button>
                <button
                  onClick={async (e) => {
                    e.stopPropagation();
                    if (!onDelete) {
                      toast.error('Delete action is not available.');
                      setShowDeleteConfirm(false);
                      return;
                    }
                    setIsDeleting(true);
                    try {
                      await onDelete($id);
                      toast.success('Post deleted successfully');
                      navigate('/');
                    } catch (error) {
                      console.error('Error deleting post:', error);
                      toast.error('Failed to delete post');
                      setShowDeleteConfirm(false);
                    } finally {
                      setIsDeleting(false);
                    }
                  }}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors flex items-center"
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Deleting...
                    </>
                  ) : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="p-6">
          <h2 className="text-lg font-semibold text-white group-hover:text-primary-300 transition-colors duration-200 mb-2 line-clamp-2 leading-tight">
            {title || 'Untitled Post'}
          </h2>

          <div className="flex items-center justify-between text-sm text-neutral-400">
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Recently updated</span>
            </span>

            <div className="flex items-center space-x-1 text-primary-400 group-hover:text-primary-300 transition-colors duration-200">
              <span className="font-medium">Read more</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
