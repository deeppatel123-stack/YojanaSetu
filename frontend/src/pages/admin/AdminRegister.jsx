import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShieldCheck, Mail, Lock, User, AlertCircle } from 'lucide-react';
export default function AdminRegister() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { t } = useLanguage();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError(t('auth.passwordMismatch'));
            return;
        }
        if (password.length < 6) {
            setError(t('auth.passwordTooShort'));
            return;
        }
        setIsLoading(true);
        const result = await register(name, email, password, 'admin');
        setIsLoading(false);
        if (result.success) {
            navigate('/admin');
        }
        else {
            setError(result.error || t('auth.register.failed'));
        }
    };
    return (<Layout>
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-md mx-auto">
          <Card className="border-border shadow-lg">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-md">
                <ShieldCheck className="h-7 w-7 text-primary-foreground"/>
              </div>
              <CardTitle className="font-display text-2xl">{t('admin.registerTitle')}</CardTitle>
              <CardDescription>{t('admin.registerDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (<div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0"/>
                    {error}
                  </div>)}

                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="h-4 w-4"/>
                    {t('auth.name')}
                  </Label>
                  <Input id="name" type="text" placeholder={t('auth.placeholderName')} value={name} onChange={(e) => setName(e.target.value)} required/>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4"/>
                    {t('auth.email')}
                  </Label>
                  <Input id="email" type="email" placeholder={t('auth.placeholderEmail')} value={email} onChange={(e) => setEmail(e.target.value)} required/>
                </div>

                <div className="py-2">
                  <div className="flex items-center gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg text-sm text-foreground">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0"/>
                    {t('admin.roleAssigned')}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4"/>
                    {t('auth.password')}
                  </Label>
                  <Input id="password" type="password" placeholder={t('auth.placeholderCreatePassword')} value={password} onChange={(e) => setPassword(e.target.value)} required/>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                    <Lock className="h-4 w-4"/>
                    {t('auth.confirmPassword')}
                  </Label>
                  <Input id="confirmPassword" type="password" placeholder={t('auth.placeholderConfirmPassword')} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required/>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? t('auth.creatingAccount') : t('admin.registerButton')}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                {t('admin.hasAccount')}{' '}
                <Link to="/admin/login" className="text-primary font-medium hover:underline">
                  {t('admin.loginLink')}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>);
}