import React from 'react';

function ProtectedPage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Welcome to the Protected Page!</h2>
      <p>This content is only visible to authenticated users.</p>
    </div>
  );
}

export default ProtectedPage;
