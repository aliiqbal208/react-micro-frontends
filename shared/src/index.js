import * as utils from './utils.js';
import store from './redux/store.js';
import { useAppDispatch, useAppSelector } from './redux/hooks.js';

// Export Redux slices
export * from './redux/slices/userSlice.js';
export * from './redux/slices/themeSlice.js';
export * from './redux/slices/cartSlice.js';

export { utils, store, useAppDispatch, useAppSelector };

export default {
  utils,
  store,
  useAppDispatch,
  useAppSelector
};
