import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import App from './App.vue'
import router from './router'

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'run4ward',
    themes: {
      run4ward: {
        dark: false,
        colors: {
          primary: '#235439',
          'on-primary': '#ffffff',
          background: '#ffffff',
          'on-background': '#19211b',
          surface: '#f7faf6',
          'on-surface': '#19211b',
          'surface-container': '#e8efe7',
          'on-surface-container': '#19211b',
        },
      },
    },
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')