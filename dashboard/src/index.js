import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import { Provider } from 'react-redux';
import App from './App';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: (props) => {
    // Dynamically import store from federated shared-utils
    const [store, setStore] = React.useState(null);
    
    React.useEffect(() => {
      import('shared/store').then((module) => {
        setStore(module.default);
      }).catch(err => {
        console.error('Failed to load store:', err);
      });
    }, []);
    
    if (!store) {
      return <div>Loading...</div>;
    }
    
    return (
      <Provider store={store}>
        <App {...props} />
      </Provider>
    );
  },
  errorBoundary(err, info, props) {
    return (
      <div style={{ padding: '20px', background: '#fee', border: '1px solid #fcc' }}>
        <h2>Dashboard Error</h2>
        <p>{err.message}</p>
      </div>
    );
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
