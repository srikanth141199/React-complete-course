import { useEffect } from 'react';
import authFetch from '../axios/interseptors';
import axios from 'axios';

const url = 'https://course-api.com/react-store-products';

const Interceptors = () => {
  const fetchData = async () => {

    try {
      const res1 = await authFetch(url);
      console.log(res1);
    } catch (error) {
      console.log(error.response);
    }


  };

  useEffect(() => {
    fetchData();
  }, []);

  return <h2 className='text-center'>interceptors</h2>;
};
export default Interceptors;
