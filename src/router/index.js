import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
import ContactUs from '@/components/ContactUs.vue'
import Menu from '@/components/Menu.vue'
import MenuItem from '@/components/MenuItem.vue'
import Orders from '@/components/Orders.vue'
import Reservation from '@/components/Reservation.vue'
import SignUp from '@/components/SignUp.vue'
import UserProfile from '@/components/UserProfile.vue'
import Admin from '@/components/Admin.vue'  


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'Home',
      path: '/',
      component: Home,
    },
    {
      name: 'Login',        
      path: '/login',
      component: Login,
    },
    {
      name: 'ContactUs',    
      path: '/contact',
      component: ContactUs,
    },
    {
      name: 'Menu',     
      path: '/menu',
      component: Menu,
    },
    {
      name: 'MenuItem',
      path: '/menuitem',
      component: MenuItem,
    },
    {
      name: 'Orders', 
      path: '/orders',
      component: Orders,
    },
    {
      name: 'Reservation', 
      path: '/reservation',
      component: Reservation,
    },
    {
      name: 'SignUp', 
      path: '/signup',
      component: SignUp,
    },
    {
      name: 'UserProfile',
      path: '/userprofile',
      component: UserProfile,   

    },
    {
      name: 'Admin',
      path: '/admin',
      component: Admin,
    }

  ],
})

export default router
