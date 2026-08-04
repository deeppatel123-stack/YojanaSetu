import { useProfile } from '@/contexts/ProfileContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, MapPin, Wallet, Briefcase, GraduationCap, Users, Accessibility, Edit2, CheckCircle2 } from 'lucide-react';
export function ProfileSummary({ onEdit, onProceed }) {
    const { profile } = useProfile();
    const { t, tr } = useLanguage();
    const genderLabel = profile.gender ? t(`profile.gender.${profile.gender}`) : '';
    const profileItems = [
        {
            icon: User,
            label: t('profile.ageGender'),
            value: t('profile.ageGenderValue').replace('{age}', profile.age || '—').replace('{gender}', genderLabel)
        },
        { icon: MapPin, label: t('profile.state'), value: tr(profile.state) },
        { icon: Wallet, label: t('profile.annualIncome'), value: tr(profile.incomeRange) },
        { icon: Briefcase, label: t('profile.occupation'), value: tr(profile.occupation) },
        { icon: GraduationCap, label: t('profile.education'), value: tr(profile.education) },
        { icon: Users, label: t('profile.familyStatus'), value: tr(profile.familyStatus) },
    ];
    return (<div className="space-y-6 animate-fade-in">
      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-5 w-5 text-success"/>
            </div>
            <div>
              <CardTitle className="font-display text-xl">{t('profile.profileComplete')}</CardTitle>
              <p className="text-sm text-muted-foreground">{t('profile.reviewDetails')}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onEdit} className="gap-2">
            <Edit2 className="h-4 w-4"/>
            {t('profile.edit')}
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {profileItems.map((item) => {
            const Icon = item.icon;
            return (<div key={item.label} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <Icon className="h-5 w-5 text-primary mt-0.5"/>
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </div>);
        })}
          </div>

          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Accessibility className="h-5 w-5 text-primary"/>
            <div>
              <p className="text-xs text-muted-foreground">{t('profile.disabilityStatus')}</p>
              <p className="font-medium text-foreground">
                {profile.disability ? t('profile.disability') : t('profile.notApplicable')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <Badge variant="category">{tr(profile.category)}</Badge>
            <span className="text-sm text-muted-foreground">{t('profile.category')}</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button variant="hero" size="xl" onClick={onProceed} className="w-full sm:w-auto">
          {t('profile.proceed')}
        </Button>
      </div>
    </div>);
}