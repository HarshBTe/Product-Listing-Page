import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Product from './pages/Product';

export default [
  { path: '/', element: Home },
  { path: '/sign-in', element: SignIn },
  { path: '/sign-up', element: SignUp },
  { path: '/product/:id', element: Product },
];
