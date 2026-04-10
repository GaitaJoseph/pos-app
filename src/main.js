/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

//axios
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = "https://pos-backend.gaitech.co.ke/api/";
//"http://localhost:8000/api/";



axios.interceptors.response.use(
    response => response,
    error => {
        // Cookie missing / session expired
        if (error.response?.status === 401 || error.response?.status === 419) {
            window.location.href = "/";
        }

        return Promise.reject(error);
    }
);


// Composables
import { createApp } from 'vue'

// Styles
import 'unfonts.css'

const app = createApp(App)

app.config.globalProperties.$axios = axios;

registerPlugins(app)

app.mount('#app')
