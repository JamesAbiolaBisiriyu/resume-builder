// File Purpose: Application entry point that mounts the React app and global providers.
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppStateProvider } from './context/AppContext.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import Auth0ProviderWithNavigate from './components/Auth0ProviderWithNavigate.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Auth0ProviderWithNavigate>
      <AppStateProvider>
        <Provider store={store}>
          <App />
        </Provider>
      </AppStateProvider>
    </Auth0ProviderWithNavigate>
  </BrowserRouter>
)
