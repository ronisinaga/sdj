import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Main from '@modules/main/Main';
import Login from '@modules/login/Login';
import Register from '@modules/register/Register';
import ForgetPassword from '@modules/forgot-password/ForgotPassword';
import RecoverPassword from '@modules/recover-password/RecoverPassword';
import { useWindowSize } from '@app/hooks/useWindowSize';
import { calculateWindowSize } from '@app/utils/helpers';
import { setWindowSize } from '@app/store/reducers/ui';
import ReactGA from 'react-ga4';

import Dashboard from '@pages/Dashboard';
import Blank from '@pages/Blank';
import SubMenu from '@pages/SubMenu';
import Profile from '@pages/profile/Profile';
import RoleLayout from '@pages/role/Layout';
import Role from '@pages/role/View';
import RoleAdd from '@pages/role/Add';
import RoleEdit from '@pages/role/Edit';
import RegionalLayout from '@pages/regional/Layout';
import Regional from '@pages/regional/View';
import RegionalAdd from '@pages/regional/Add';
import RegionalEdit from '@pages/regional/Edit';

import PublicRoute from './routes/PublicRoute';
import PrivateRoute from './routes/PrivateRoute';
import { setCurrentUser } from './store/reducers/auth';

import { firebaseAuth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { useAppDispatch, useAppSelector } from './store/store';
import { Loading } from './components/Loading';
import ServiceTypeLayout from './pages/servicetype/Layout';
import ServiceTypeAdd from '@pages/servicetype/Add';
import ServiceTypeEdit from '@pages/servicetype/Edit';
import ServiceType from '@pages/servicetype/View';
import RelationshipLayout from './pages/relationship/Layout';
import RelationshipAdd from '@pages/relationship/Add';
import RelationshipEdit from '@pages/relationship/Edit';
import Relationship from '@pages/relationship/View';
import EmergencyLayout from './pages/emergency/Layout';
import EmergencyAdd from '@pages/emergency/Add';
import EmergencyEdit from '@pages/emergency/Edit';
import Emergency from '@pages/emergency/View';
import ServiceLayout from './pages/service/Layout';
import ServiceAdd from '@pages/service/Add';
import ServiceEdit from '@pages/service/Edit';
import Service from '@pages/service/View';
import CongregationLayout from './pages/congregation/Layout';
import CongregationAdd from '@pages/congregation/Add';
import CongregationEdit from '@pages/congregation/Edit';
import CongregationDetail from '@pages/congregation/Detail';
import Congregation from '@pages/congregation/View';
import CongreReportLayout from './pages/cogrereport/Layout';
import CongreReport from '@pages/cogrereport/Congregation';
import Log from './pages/Log';
import UserLayout from './pages/user/Layout';
import UserAdd from '@pages/user/Add';
import UserEdit from '@pages/user/Edit';
import User from '@pages/user/View';

const { VITE_NODE_ENV } = import.meta.env;

const App = () => {
  const windowSize = useWindowSize();
  const screenSize = useAppSelector((state) => state.ui.screenSize);
  const dispatch = useAppDispatch();
  const location = useLocation();

  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    onAuthStateChanged(
      firebaseAuth,
      (user) => {
        if (user) {
          dispatch(setCurrentUser(user));
        } else {
          dispatch(setCurrentUser(null));
        }
        setIsAppLoading(false);
      },
      (e) => {
        console.log(e);
        dispatch(setCurrentUser(null));
        setIsAppLoading(false);
      }
    );
  }, []);

  useEffect(() => {
    const size = calculateWindowSize(windowSize.width);
    if (screenSize !== size) {
      dispatch(setWindowSize(size));
    }
  }, [windowSize]);

  useEffect(() => {
    if (location && location.pathname && VITE_NODE_ENV === 'production') {
      ReactGA.send({
        hitType: 'pageview',
        page: location.pathname,
      });
    }
  }, [location]);

  if (isAppLoading) {
    return <Loading />;
  }

  return (
    <>
      <Routes>
        <Route path="/login" element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route path="/register" element={<PublicRoute />}>
          <Route path="/register" element={<Register />} />
        </Route>
        <Route path="/forgot-password" element={<PublicRoute />}>
          <Route path="/forgot-password" element={<ForgetPassword />} />
        </Route>
        <Route path="/recover-password" element={<PublicRoute />}>
          <Route path="/recover-password" element={<RecoverPassword />} />
        </Route>
        <Route path="/" element={<PrivateRoute />}>
          <Route path="/" element={<Main />}>
            <Route path="/sub-menu-2" element={<Blank />} />
            <Route path="/sub-menu-1" element={<SubMenu />} />
            <Route path="/blank" element={<Blank />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/role" element={<RoleLayout />}>
              <Route path="add" Component={RoleAdd} />
              <Route path="edit/:id" Component={RoleEdit} />
              <Route path="/role" element={<Role />} />
            </Route>
            <Route path="/regional" element={<RegionalLayout />}>
              <Route path="add" element={<RegionalAdd />} />
              <Route path="edit/:id" element={<RegionalEdit />} />
              <Route path="/regional" element={<Regional />} />
            </Route>
            <Route path="/servicetype" element={<ServiceTypeLayout />}>
              <Route path="add" element={<ServiceTypeAdd />} />
              <Route path="edit/:id" element={<ServiceTypeEdit />} />
              <Route path="/servicetype" element={<ServiceType />} />
            </Route>
            <Route path="/relationship" element={<RelationshipLayout />}>
              <Route path="add" element={<RelationshipAdd />} />
              <Route path="edit/:id" element={<RelationshipEdit />} />
              <Route path="/relationship" element={<Relationship />} />
            </Route>
            <Route path="/emergency" element={<EmergencyLayout />}>
              <Route path="add" element={<EmergencyAdd />} />
              <Route path="edit/:id" element={<EmergencyEdit />} />
              <Route path="/emergency" element={<Emergency />} />
            </Route>
            <Route path="/service" element={<ServiceLayout />}>
              <Route path="add" element={<ServiceAdd />} />
              <Route path="edit/:id" element={<ServiceEdit />} />
              <Route path="/service" element={<Service />} />
            </Route>
            <Route path="/congregation" element={<CongregationLayout />}>
              <Route path="add" element={<CongregationAdd />} />
              <Route path="edit/:id" element={<CongregationEdit />} />
              <Route path="detail/:id" element={<CongregationDetail />} />
              <Route path="/congregation" element={<Congregation />} />
            </Route>
            <Route path="/cogreport" element={<CongreReportLayout />}>
              <Route path="/cogreport" element={<CongreReport />} />
            </Route>
            <Route path="/user" element={<UserLayout />}>
              <Route path="add" element={<UserAdd />} />
              <Route path="edit/:id" element={<UserEdit />} />
              <Route path="/user" element={<User />} />
            </Route>
            <Route path="/log" Component={Log} />
            <Route path="/" element={<Dashboard />} />
          </Route>
        </Route>
      </Routes>
      <ToastContainer
        autoClose={3000}
        draggable={false}
        position="top-right"
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnHover
      />
    </>
  );
};

export default App;
