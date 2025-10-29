// Correct hooks must come from react-redux, not redux core library
import { useDispatch, useSelector } from 'react-redux';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector; // keep generic typing simple for JS setup
