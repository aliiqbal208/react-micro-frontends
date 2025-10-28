import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import { Provider } from 'react-redux';
import App from './App';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: (props) => {
    // Get Redux store from shared-utils
    const getStore = async () => {
      const { store } = await System.import('@micro-frontends/shared-utils');
      return store;
    };

    const [reduxStore, setReduxStore] = React.useState(null);

    React.useEffect(() => {
      getStore().then(setReduxStore);
    }, []);

    if (!reduxStore) {
      return <div>Loading...</div>;
    }

    return (
      <Provider store={reduxStore}>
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
