import Catalog from "./components/Catalog/Catalog"
import {Routes, Route} from 'react-router-dom';
import Book from "./components/BookPage/Book";
import Login from "./components/Authentication/Login/Login"
import Registration from "./components/Authentication/Registration/Registration"
import MainLayout from "./components/MainLayout";
import ManageBook from "./components/ManageBookPage/ManageBook";
import DeliverAndOrder from "./components/DeliverAndOrder/DeliverAndOrder";
import ContactUs from "./components/ContactUs/ContactUs";
import AboutUs from "./components/AboutUs/AboutUs";
import AdminPage from "./components/RolePages/AdminPages/AdminPage"
import OrderPage from "./components/RolePages/OrderPages/OrderPage"
import UserPage from "./components/RolePages/UserPages/UserPage"
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from "./components/Contexts/AuthProvider";
import Error403 from "./components/Error/Error403";

const App = () => {
  const { user, isLoading } = useAuth()

  if (isLoading) return <div>Загрузка...</div>;

  return(
      <Routes>
        <Route path="/" element={<MainLayout/>}>
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/" element={<Catalog />} />
          <Route path="/books/:id" element={<Book />}/>

          <Route path="/403" element={<Error403 />}/>

          <Route element={<ProtectedRoute user={user} allowedRoles={[2]} />}>
            <Route path="/admin" element={<AdminPage />}/>
            <Route path="/manage-book" element={<ManageBook />}/>
            <Route path="/manage-book/:id" element={<ManageBook />}/>
            <Route path="/manage-order" element={<OrderPage />}/>
          </Route>
          
          <Route path="/deliver-and-order" element={<DeliverAndOrder />}/>
          <Route path="/contact-us" element={<ContactUs />}/>
          <Route path="/about-us" element={<AboutUs />}/>
          
          <Route element={<ProtectedRoute user={user} allowedRoles={[1, 2]}/>}>
            <Route path="/bought-books" element={<UserPage />}/>
          </Route>
        </Route>
        
        <Route path="/auth/login" element={<Login />}/>
        <Route path="/auth/register" element={<Registration />}/>
      </Routes>
  )
}

export default App