import React from 'react'
import { Routes,Route, Navigate } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import CallPage from './pages/CallPage.jsx'
import ChatPage from './pages/ChatPage.jsx'


import PageLoader from './components/PageLoader.jsx'

import useAuthUser from './hooks/useAuthUser.js'
import  Layout  from './components/Layout.jsx'
import { useThemeStore } from './store/useThemeStore.js'
import FriendsPage from './pages/FriendsPage.jsx'



const App = () => {
  const{isLoading,authUser} = useAuthUser();
  const {theme}=useThemeStore();

const isAuthenticated = Boolean(authUser)
const isOnboarded = authUser?.isOnboarded;

  if(isLoading) return <PageLoader/>;

  return (
    <div className='h-screen' data-theme={theme}>
     
     <Routes>
    <Route 
    path='/' element={isAuthenticated && isOnboarded?(
      <Layout showSidebar={true}>
      <HomePage/>
      </Layout>):(<Navigate to ={!isAuthenticated?"/login":"/onboarding"}/>)} />
      <Route path='/login' element={!isAuthenticated ? <LoginPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />} />
      <Route 
      path='/notifications' 
      element={isAuthenticated && isOnboarded?(<Layout showSidebar={true}><NotificationsPage/></Layout>):(<Navigate to={!isAuthenticated ? "/login": "/onboarding"}/>)
      }
      />

      <Route 
      path='/friends' 
      element={isAuthenticated && isOnboarded?(<Layout showSidebar={true}><FriendsPage/></Layout>):(<Navigate to={!isAuthenticated ? "/login": "/onboarding"}/>)
      }
      />

      <Route path='/signup' element={!isAuthenticated?<SignupPage />:<Navigate to={isOnboarded? "/" : "/onboarding"}/>} />
      <Route path='/onboarding' element={isAuthenticated ? (
              !isOnboarded ? (
                <OnboardingPage />
              ) : (
                <Navigate to="/" />
              )
            ) : (
              <Navigate to="/login" />
            )} />
      <Route path="/call/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <CallPage />
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          } />
      <Route path='/chat/:id' element={isAuthenticated && isOnboarded?(<Layout showSidebar={true}><ChatPage/></Layout>):(<Navigate to={!isAuthenticated ? "/login": "/onboarding"}/>)} />
      
     </Routes>
     
    </div>
  )
}

export default App
