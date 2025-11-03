import { createRouter, createWebHistory } from 'vue-router'
import AccueilView from '../views/AccueilView.vue'
import ForfaitsView from '../views/ForfaitsView.vue'
import AProposView from '../views/AProposView.vue'
import FormulaireView from '../views/FormulaireView.vue'

const routes = [
  {
    path: '/',
    name: 'accueil',
    component: AccueilView
  },
  {
    path: '/forfaits',
    name: 'forfaits',
    component: ForfaitsView
  },
  {
    path: '/forfaits/nouveau',
    name: 'forfait-nouveau',
    component: FormulaireView
  },
  {
    path: '/forfaits/modifier/:id',
    name: 'forfait-modifier',
    component: FormulaireView,
    props: true
  },
  {
    path: '/a-propos',
    name: 'apropos',
    component: AProposView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
