import React from 'react'
import { useNavigate } from 'react-router-dom'
const BackButton = () => {
    const navigate = useNavigate();

    const handleGoBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/', { replace: true });
        }
    };

return (
  <div className="flex justify-end mt-5 pr-5">
    <button
      onClick={handleGoBack}
      className="px-4 py-2
                 bg-blue-600 text-white rounded-lg shadow
                 hover:bg-blue-700 transition"
    >
      ← Back
    </button>
  </div>
);
}

export default BackButton