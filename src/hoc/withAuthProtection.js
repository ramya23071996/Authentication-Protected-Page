import React from 'react';
import { isAuthenticated } from '../utils/auth';

const withAuthProtection = (WrappedComponent) => {
  return function AuthProtected(props) {
    if (isAuthenticated()) {
      return <WrappedComponent {...props} />;
    }
    return <div style={{ color: 'red', textAlign: 'center', marginTop: '40px' }}>Access Denied</div>;
  };
};

export default withAuthProtection;
