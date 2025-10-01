import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import HomePage from './pages/HomePage';
import EventPage,{loader as example} from './pages/EventPage';
import EventDetailPage,{loader as eventdetailloader,action as eventaction } from './pages/EventDetailPage';
import NewEventPage from './pages/NewEventPage';
import EditEventPage from './pages/EditEventPage';
import RootLayout from './pages/RootLayout';
import RootEventLayout from './pages/RootEventLayout';
import ErrorPage from './pages/Error';
import {action as Eventmanipulation} from './components/EventForm';
const router=createBrowserRouter([
  {path:'/',element:<RootLayout />,
    errorElement:<ErrorPage />,
    children:[
      {index:true,element:<HomePage />},
      {path:'events',element:<RootEventLayout />,
      children:[
            {index:true, element:<EventPage />,loader:example},
            {path:':id',id:'event-detail',loader:eventdetailloader,
                children:[
                    {index:true,element:<EventDetailPage />,action:eventaction},
                    {path:'edit',element:<EditEventPage />,action:Eventmanipulation}]},
    
            {path:'new',element:<NewEventPage />,action:Eventmanipulation}
    
  ]
  }
    ]}
  ]);
function App() {

 return <RouterProvider router={router} />;
}

export default App;
