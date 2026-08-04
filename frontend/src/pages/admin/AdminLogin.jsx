import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShieldCheck, Mail, Lock, AlertCircle } from 'lucide-react';
export default function AdminLogin() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const result = await login(email, password);
        setIsLoading(false);
        if (result.success) {
            navigate('/admin');
        }
        else {
            setError(result.error || t('auth.login.failed'));
        }
    };
    return (<Layout>
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-md mx-auto">
          <Card className="border-border shadow-lg">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-md">
                <ShieldCheck className="h-7 w-7 text-primary-foreground"/>
              </div>
              <CardTitle className="font-display text-2xl">{t('admin.loginTitle')}</CardTitle>
              <CardDescription>{t('admin.loginDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (<div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0"/>
                    {error}
                  </div>)}

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4"/>
                    {t('auth.email')}
                  </Label>
                  <Input id="email" type="email" placeholder={t('auth.placeholderEmail')} value={email} onChange={(e) => setEmail(e.target.value)} required/>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4"/>
                    {t('auth.password')}
                  </Label>
                  <Input id="password" type="password" placeholder={t('auth.placeholderPassword')} value={password} onChange={(e) => setPassword(e.target.value)} required/>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? t('auth.loggingIn') : t('admin.loginButton')}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                {t('admin.noAccount')}{' '}
                <Link to="/admin/register" className="text-primary font-medium hover:underline">
                  {t('admin.registerLink')}
                </Link>
                <span className="mx-2">·</span>
                <Link to="/login" className="text-muted-foreground hover:text-primary hover:underline">
                  {t('admin.userLoginLink')}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>);
}