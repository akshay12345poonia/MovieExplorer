import { useEffect } from 'react';
import { throttle } from '../utils/helpers';

export const useInfiniteScroll = (callback) => {
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >= 
        document.documentElement.offsetHeight - 1000
      ) {
        callback()
      }
    }
    const throttledHandleScroll = throttle(handleScroll, 200);
    
    window.addEventListener("scroll", throttledHandleScroll);
    return () => window.removeEventListener("scroll", throttledHandleScroll);
  },[callback])
}