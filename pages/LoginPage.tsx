import React, { useState, useEffect } from 'react';
import { LogIn, AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import { authService } from '../services/authService';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Vérifier si déjà connecté
    if (authService.isAuthenticated()) {
      authService.verifyToken().then(isValid => {
        if (isValid) {
          onLoginSuccess();
        }
      });
    }
  }, [onLoginSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login({ email, password });

      if (response.success) {
        onLoginSuccess();
      } else {
        setError(response.error || 'Erreur de connexion');
      }
    } catch (err) {
      setError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="w-full max-w-md px-6">
        {/* Logo et titre */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ backgroundColor: '#0F172A' }}>
            <img src="INGLOGO.jpg" alt="ING-GROUPE" className="h-10 w-auto" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Console Admin</h1>
          <p className="text-slate-500 text-sm">Connectez-vous pour accéder au tableau de bord</p>
        </div>

        {/* Formulaire de connexion */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all"
                style={{ focusRingColor: '#F97316' }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                placeholder="admin@ing-groupe.cg"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-slate-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all"
                  style={{ focusRingColor: '#F97316' }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#0F172A' }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#F97316')}
              onMouseLeave={(e) => !loading && (e.currentTarget.style.backgroundColor = '#0F172A')}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  Se connecter
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400 text-center">
              Identifiants par défaut: admin@ing-groupe.cg / Admin123!
            </p>
            <p className="text-xs text-slate-400 text-center mt-2">
              ⚠️ Changez le mot de passe après la première connexion
            </p>
          </div>
        </div>

        {/* Retour au site */}
        <div className="text-center mt-6">
          <a
            href="#home"
            className="text-sm text-slate-500 hover:text-slate-900 transition-colors inline-flex items-center gap-2"
          >
            ← Retour au site public
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;