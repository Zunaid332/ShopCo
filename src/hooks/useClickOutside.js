import { useEffect, useRef } from 'react';

// Calls onOutside when the user clicks anywhere outside the element the returned ref is attached to
export default function useClickOutside(onOutside) {
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onOutside();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [onOutside]);

  return ref;
}
