import { useContext } from 'react';
import { TimeContext } from './timeContext';

export const useTime = () => useContext(TimeContext);
