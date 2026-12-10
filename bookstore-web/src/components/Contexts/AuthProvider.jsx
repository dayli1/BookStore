import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/auth/me')
            .then(resp => {
                if (resp.data) setUser(resp.data);
            })
            .catch(() => setUser(null))
            .finally(() => setIsLoading(false));
    }, []);

    const logout = () => {
        api.post("/auth/logout")
            .then(() => {
                setUser(null);
                navigate('/auth/login');
            })
            .catch(err => console.error(err));
    };

    const login = (email, password) => {
        return api.post('/auth/login', {email, password})
            .then(resp => {
                if(resp.data != null){
                    setUser(resp.data)
                    navigate('/catalog')
                }
            });
    }

    const registration = (email, password) => {
        return api.post('/auth/register', {email, password})
            .then(resp => {
                setUser(resp.data)
                navigate('/auth/login')
            })
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, logout, setUser, login, registration }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
