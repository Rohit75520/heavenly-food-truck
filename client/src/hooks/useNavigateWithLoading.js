import { useNavigate } from 'react-router-dom';
import useStore from '../store';

const useNavigateWithLoading = () => {
  const navigate = useNavigate();
  const startLoading = useStore((state) => state.startLoading);
  const stopLoading = useStore((state) => state.stopLoading);

  const navigateWithLoading = (path) => {
    startLoading();
    setTimeout(() => {
      navigate(path);
      stopLoading();
    }, 500); // 500ms delay to simulate loading
  };

  return navigateWithLoading;
};

export default useNavigateWithLoading;
