import { createApp } from 'vue'

import CompanyDashboardComponent from './components/CompanyDashboardComponent.vue';

const app = createApp({});

app.component('company-dashboard', CompanyDashboardComponent);


app.mount('#app');