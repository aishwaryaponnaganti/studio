'use client';

import Image from 'next/image';
import { useActionState, useState } from 'react';
import { Building, MapPin, Shield, Star, LocateFixed, Loader2, ArrowRight, Link as LinkIcon, CalendarClock, Users } from 'lucide-react';
import { generateJobDescription } from '@/ai/flows/generate-job-descriptions';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';
import { useTranslations } from '@/hooks/use-translations';
import { CareerAdvisor } from './career-advisor';
import { InterviewSimulator } from './interview-simulator';
import { ScholarshipFinder } from './scholarship-finder';

const jobs = [
    // Professional Jobs
    { id: 1, title: 'Senior React Developer', company: 'Tech Mahindra', location: 'Bangalore', type: 'Professional', safety: 5, imageId: 'job-corporate', source: 'Naukri.com' },
    { id: 2, title: 'Digital Marketing Manager', company: 'Growthify', location: 'Remote', type: 'Professional', safety: 5, imageId: 'job-corporate', source: 'LinkedIn' },
    { id: 3, title: 'Data Scientist', company: 'Tata Consultancy Services', location: 'Hyderabad', type: 'Professional', safety: 5, imageId: 'job-corporate', source: 'Foundit' },
    { id: 4, title: 'Registered Nurse', company: 'Apollo Hospital', location: 'Delhi', type: 'Professional', safety: 5, imageId: 'job-corporate', source: 'Indeed' },

    // Home-Based & Local Jobs
    { id: 5, title: 'Housekeeping Staff', company: 'Urban Company', location: 'Mumbai', type: 'Local', safety: 4, imageId: 'job-tailor', source: 'Apna App' },
    { id: 6, title: 'Food Delivery Partner', company: 'Swiggy', location: 'Pune', type: 'Local', safety: 3, imageId: 'job-tailor', source: 'Swiggy Partner App' },
    { id: 7, title: 'Cook for Household', company: 'Private Residence (via Helper4U)', location: 'Chennai', type: 'Local', safety: 4, imageId: 'job-tailor', source: 'Helper4U' },
    { id: 8, title: 'Garment Factory Worker', company: 'Shahi Exports (via WorkIndia)', location: 'Tiruppur', type: 'Local', safety: 3, imageId: 'job-tailor', source: 'WorkIndia' },
    { id: 9, title: 'Helper in Small Store', company: 'Local Kirana Store', location: 'Kolkata', type: 'Local', safety: 3, imageId: 'job-tailor', source: 'OLX Jobs' },
    { id: 10, title: 'Child Care / Nanny', company: 'BookMyBai Verified', location: 'Noida', type: 'Local', safety: 5, imageId: 'job-tailor', source: 'BookMyBai' }
];

function SafetyRating({ rating }: { rating: number }) {
  const { t } = useTranslations();
  return (
    <div className="flex items-center gap-1" aria-label={`${t('employment.safetyRating')}: ${rating} ${t('employment.outOf5Stars')}`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
      ))}
    </div>
  );
}

function SubmitButton({ pending }: { pending: boolean }) {
  const { t } = useTranslations();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {t('common.generating')}
        </>
      ) : (
        <>
          {t('employment.generateDescriptionButton')}
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function EmploymentTab() {
  const { t } = useTranslations();
  const [monitoring, setMonitoring] = useState(false);
  const [shareSchedule, setShareSchedule] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState(generateJobDescriptionAction, null);
  const { toast } = useToast();

  async function generateJobDescriptionAction(
    _prevState: any,
    formData: FormData,
  ): Promise<{ jobDescription: string } | { error: string } | null> {
    const jobTitle = formData.get('jobTitle') as string;
    const keywords = formData.get('keywords') as string;

    if (!jobTitle || !keywords) {
      return { error: t('employment.jobDescriptionForm.error.missingFields') };
    }
    
    try {
      const result = await generateJobDescription({ jobTitle, keywords });
      return result;
    } catch (e) {
      return { error: t('employment.jobDescriptionForm.error.generationFailed') };
    }
  }


  const professionalJobs = jobs.filter(job => job.type === 'Professional');
  const localJobs = jobs.filter(job => job.type === 'Local');

  const handleMonitoringChange = (checked: boolean) => {
    setMonitoring(checked);
    if (checked) {
      setLocationError(null);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          toast({
            title: t('employment.monitoring.enabled.title'),
            description: t('employment.monitoring.enabled.description'),
          });
        },
        (error) => {
          console.error('Geolocation Error:', error);
          let description = t('employment.monitoring.error.unknown');
          if (error.code === error.PERMISSION_DENIED) {
            description = t('employment.monitoring.error.permissionDenied');
          } else if (error.code === error.POSITION_UNAVAILABLE) {
            description = t('employment.monitoring.error.unavailable');
          }
          setLocationError(description);
          toast({
            variant: 'destructive',
            title: t('employment.monitoring.error.title'),
            description,
          });
          setMonitoring(false);
          setLocation(null);
        }
      );
    } else {
      setLocation(null);
      setLocationError(null);
      toast({
        title: t('employment.monitoring.disabled.title'),
        description: t('employment.monitoring.disabled.description'),
      });
    }
  };


  const JobCard = ({ job }: { job: typeof jobs[0] }) => {
    const image = PlaceHolderImages.find(img => img.id === job.imageId);
    return (
      <Card key={job.id} className="overflow-hidden flex flex-col">
        <CardHeader className="pb-4">
          {image && (
            <div className="relative h-40 w-full mb-4">
              <Image
                src={image.imageUrl}
                alt={job.title}
                fill
                className="object-cover rounded-md"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}
          <CardTitle>{job.title}</CardTitle>
          <CardDescription className="flex items-center gap-2 pt-1">
            <Building className="h-4 w-4" /> {job.company}
          </CardDescription>
          <div className="flex justify-between items-center pt-2">
            <Badge variant={job.type === 'Professional' ? 'default' : 'secondary'}>
              {job.type === 'Professional' ? t('employment.jobType.professional') : t('employment.jobType.local')}
            </Badge>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {job.location}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow pt-0">
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <LinkIcon className="h-3 w-3" />
            <span>{t('employment.via')} {job.source}</span>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center bg-muted/50 py-3 px-6">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-muted-foreground">{t('employment.safetyRating')}</span>
            <SafetyRating rating={job.safety} />
          </div>
          <Button>{t('employment.applyNowButton')}</Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <CareerAdvisor />
        <ScholarshipFinder />
        <InterviewSimulator />
        <div>
          <h2 className="text-2xl font-bold font-headline mb-4">{t('employment.professionalJobsTitle')}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {professionalJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold font-headline mb-4">{t('employment.localJobsTitle')}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {localJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
         <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>{t('employment.jobDescriptionForm.title')}</CardTitle>
              <CardDescription>{t('employment.jobDescriptionForm.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">{t('employment.jobDescriptionForm.jobTitleLabel')}</Label>
                <Input id="jobTitle" name="jobTitle" placeholder={t('employment.jobDescriptionForm.jobTitlePlaceholder')} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords">{t('employment.jobDescriptionForm.keywordsLabel')}</Label>
                <Input id="keywords" name="keywords" placeholder={t('employment.jobDescriptionForm.keywordsPlaceholder')} required />
              </div>
              {/* @ts-ignore */}
              {state?.error && <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>}
            </CardContent>
            <CardFooter>
              <SubmitButton pending={isPending} />
            </CardFooter>
          </form>
        </Card>
        {/* @ts-ignore */}
        {state?.jobDescription && (
          <Card>
            <CardHeader>
              <CardTitle>{t('employment.generatedJobDescription.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground space-y-4 whitespace-pre-wrap font-body">
                <Textarea readOnly value={state.jobDescription} rows={12} className="bg-muted" />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      <div>
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="text-primary"/> {t('employment.familySafety.title')}</CardTitle>
            <CardDescription>{t('employment.familySafety.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4 p-4 border rounded-lg bg-background">
              <div className='flex-grow'>
                <Label htmlFor="safety-monitoring" className="font-medium flex items-center gap-2">
                  <LocateFixed className='h-4 w-4'/>
                  {monitoring ? t('employment.monitoring.monitoringActive') : t('employment.monitoring.enableMonitoring')}
                </Label>
                 <p className="text-xs text-muted-foreground mt-1">{t('employment.familySafety.liveLocation')}</p>
              </div>
              <Switch id="safety-monitoring" checked={monitoring} onCheckedChange={handleMonitoringChange} />
            </div>
             <div className="flex items-center space-x-4 p-4 border rounded-lg bg-background">
              <div className='flex-grow'>
                <Label htmlFor="share-schedule" className="font-medium flex items-center gap-2">
                  <CalendarClock className='h-4 w-4'/>
                  {t('employment.familySafety.shareSchedule.label')}
                </Label>
                <p className="text-xs text-muted-foreground mt-1">{t('employment.familySafety.shareSchedule.description')}</p>
              </div>
              <Switch id="share-schedule" checked={shareSchedule} onCheckedChange={setShareSchedule} />
            </div>

            {monitoring && location && (
               <Alert>
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>{t('employment.monitoring.status.title')}</AlertTitle>
                <AlertDescription>
                  {t('employment.monitoring.status.description', { lat: location.latitude.toFixed(4), long: location.longitude.toFixed(4) })}
                </AlertDescription>
              </Alert>
            )}
             {locationError && (
              <Alert variant="destructive">
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>{t('employment.monitoring.error.title')}</AlertTitle>
                <AlertDescription>{locationError}</AlertDescription>
              </Alert>
            )}
            <Button variant="destructive" className="w-full">
              {t('employment.monitoring.sendAlertButton')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
