'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Car } from 'lucide-react';

export default function LoginPage() {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Basic validation simulation
            if (username === 'admin' && password === 'admin') {
                await login({ username });
                router.push('/');
            } else {
                setError('Usuário ou senha incorretos');
            }
        } catch (err) {
            setError('Ocorreu um erro ao fazer login');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-500 to-purple-600">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                <div className="p-8 text-center">
                    <div className="mx-auto mb-4 bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center text-indigo-600">
                        <Car size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Sistema de Locação</h2>
                    <p className="text-gray-500">Faça login para continuar</p>
                </div>

                <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <Input
                            label="Usuário"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="admin"
                            required
                        />

                        <Input
                            label="Senha"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full mt-6"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Entrar
                    </Button>

                    <div className="text-center mt-4">
                        <small className="text-gray-400">Login padrão: admin / admin</small>
                    </div>
                </form>
            </div>
        </div>
    );
}
