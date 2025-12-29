import React, { useContext } from 'react';
import { AuthContext, AuthProvider } from './context/AuthContext.jsx';
import AuthForm from './components/AuthForm.jsx';
import Dashboard from './components/Dashboard.jsx';

const AppContent = () => {
    const { token } = useContext(AuthContext);
    const [isLogin, setIsLogin] = React.useState(true);

    if (token) return <Dashboard />;

    return <AuthForm isLogin={isLogin} toggleAuthMode={() => setIsLogin(!isLogin)} />;
};

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;