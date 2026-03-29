import Thankyou from "../Components/ThankYouPage/Thankyou";
import HomePage from "../Pages/HomePage";
import DripRedirect from "../Pages/DripRedirect";

const routes = [
  {
    path: "/",
    element: <HomePage/>,
    isProtected: false,
  },
  {
    path: "/thank-you",
    element: <Thankyou/>,
    isProtected: false,
  },
  {
    path: "/drip/:id",
    element: <DripRedirect />,
    isProtected: false,
  },
];

export default routes;