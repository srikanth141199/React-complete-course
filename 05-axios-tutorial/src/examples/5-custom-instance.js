import axios from 'axios';
import { useEffect } from 'react';
import authFetch from '../axios/custom';

const randomUserUrl = 'https://randomuser.me/api';

const CustomInstance = () => {
  const fetchData = async () => {

    try {
      const res1 = await authFetch('./react-store-products');
      const res2 = await axios(randomUserUrl);

      console.log(res1,res2);
    } catch (error) {
      console.log(error.response);
    }
    console.log('custom axios instance');
  };

  useEffect(() => {
    fetchData();
  }, []);

  return <h2 className='text-center'>custom instance</h2>;
};
export default CustomInstance;
