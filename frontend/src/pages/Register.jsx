import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserPlus, Mail, Lock, User, GraduationCap, Wheat, AlertCircle, ShieldCheck } from 'lucide-react';
export default function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { t } = useLanguage();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('student');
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
        const result = await register(name, email, password, role);
        setIsLoading(false);
        if (result.success) {
            navigate('/dashboard');
        }
        else {
            setError(result.error || 'Registration failed');
        }
    };
    return (<Layout>
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-md mx-auto">
          <Card className="border-border shadow-lg">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-md">
                <UserPlus className="h-7 w-7 text-primary-foreground"/>
              </div>
              <CardTitle className="font-display text-2xl">{t('auth.register.title')}</CardTitle>
              <CardDescription>{t('auth.register.subtitle')}</CardDescription>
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

                <div className="space-y-3">
                  <Label>{t('auth.role')}</Label>
                  <RadioGroup value={role} onValueChange={(value) => setRole(value)} className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <RadioGroupItem value="student" id="student" className="peer sr-only"/>
                      <Label htmlFor="student" className="flex flex-col items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-muted">
                        <GraduationCap className="h-8 w-8 text-primary"/>
                        <span className="font-medium">{t('auth.roles.student')}</span>
                      </Label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="farmer" id="farmer" className="peer sr-only"/>
                      <Label htmlFor="farmer" className="flex flex-col items-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-muted">
                        <Wheat className="h-8 w-8 text-primary"/>
                        <span className="font-medium">{t('auth.roles.farmer')}</span>
                      </Label>
                    </div>
                  </RadioGroup>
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
                  {isLoading ? t('auth.creatingAccount') : t('auth.register.button')}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                {t('auth.register.hasAccount')}{' '}
                <Link to="/login" className="text-primary font-medium hover:underline">
                  {t('auth.register.loginLink')}
                </Link>
                <span className="mx-2 text-muted-foreground/40">·</span>
                <Link to="/admin/login" className="flex items-center justify-center gap-1 text-muted-foreground hover:text-primary hover:underline mt-1">
                  <ShieldCheck className="h-3.5 w-3.5"/>
                  {t('auth.adminLink')}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>);
}
