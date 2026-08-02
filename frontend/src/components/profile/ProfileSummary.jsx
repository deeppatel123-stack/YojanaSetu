import { useProfile } from '@/contexts/ProfileContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, MapPin, Wallet, Briefcase, GraduationCap, Users, Accessibility, Edit2, CheckCircle2 } from 'lucide-react';
export function ProfileSummary({ onEdit, onProceed }) {
    const { profile } = useProfile();
    const profileItems = [
        {
            icon: User,
            label: 'Age & Gender',
            value: `${profile.age} years, ${profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1)}`
        },
        { icon: MapPin, label: 'State', value: profile.state },
        { icon: Wallet, label: 'Annual Income', value: profile.incomeRange },
        { icon: Briefcase, label: 'Occupation', value: profile.occupation },
        { icon: GraduationCap, label: 'Education', value: profile.education },
        { icon: Users, label: 'Family Status', value: profile.familyStatus },
    ];
    return (<div className="space-y-6 animate-fade-in">
      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-5 w-5 text-success"/>
            </div>
            <div>
              <CardTitle className="font-display text-xl">Profile Complete</CardTitle>
              <p className="text-sm text-muted-foreground">Review your details below</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onEdit} className="gap-2">
            <Edit2 className="h-4 w-4"/>
            Edit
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
              <p className="text-xs text-muted-foreground">Disability Status</p>
              <p className="font-medium text-foreground">
                {profile.disability ? 'Person with Disability' : 'Not Applicable'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <Badge variant="category">{profile.category}</Badge>
            <span className="text-sm text-muted-foreground">Category</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button variant="hero" size="xl" onClick={onProceed} className="w-full sm:w-auto">
          Proceed to Scheme Discovery
        </Button>
      </div>
    </div>);
}
