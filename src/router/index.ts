import Details from '@/views/Details.vue'
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Profile from '@/views/Profile.vue'
import ProfileIzmena from '@/views/ProfileIzmena.vue'
import RezervacijaEdit from '@/views/RezervacijaEdit.vue'
import RezervacijaNova from '@/views/RezervacijaNova.vue'
import Rezervaije from '@/views/Rezervaije.vue'
import Signup from '@/views/Signup.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home,
      meta: {
        title: 'Početna'
      }
    },
    {
      path: '/predstava/:predstavaId',
      component: Details,
      meta: {
        title: 'Detalji'
      }
    },
    {
      path: '/login',
      component: Login,
      meta: {
        title: 'Login'
      }
    },
    {
      path: '/signup',
      component: Signup,
      meta: {
        title: 'Signup'
      }
    },
    {
      path: '/rezervacije',
      component: Rezervaije,
      meta: {
        title: 'Rezervaije'
      }
    },
    {
      path: '/rezervacija-nova',
      component: RezervacijaNova,
      meta: {
        title: 'Nova rezervaija'
      }
    },
    {
      path: '/rezervacija-edit/:rezervacijaId',
      component: RezervacijaEdit,
      meta: {
        title: 'Izmena rezervaije'
      }
    },
    {
      path: '/profile',
      component: Profile,
      meta: {
        title: 'Profil'
      }
    },
    {
      path: '/profile-izmena',
      component: ProfileIzmena,
      meta: {
        title: 'Izmena profila'
      }
    },
  ],
})

export default router
